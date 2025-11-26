import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import Reveal from './Reveal.jsx';
import SlidingCards from './SlidingCards.jsx';

import { cancer_info } from './information/cancer-info.js';
import { instrument_info } from './information/instrument-info.js';

// Friendly names for body regions shown in the sidebar
const translation_of_types = {
  'Head': 'Head',
  'Chest': 'Chest',
  'Abdomen': 'Abdomen',
  'Pelvis': 'Pelvis',
  'Left Arm': 'Left Arm',
  'Right Arm': 'Right Arm',
  'Left Leg': 'Left Leg',
  'Right Leg': 'Right Leg',
}

// Tag meshes in the GLB with a region so we can highlight and query info
function applyRegionTags(gltfScene) {
  const REGION_RULES = [
    { region: 'Head', includes: ['head', 'skull', 'face'] },
    { region: 'Chest', includes: ['chest', 'thorax', 'rib', 'clavicle', 'sternum'] },
    { region: 'Abdomen', includes: ['abdomen', 'stomach', 'belly'] },
    { region: 'Pelvis', includes: ['pelvis', 'hip', 'pelvic'] },
    { region: 'LeftArm', includes: ['leftarm', 'l_arm', 'leftshoulder', 'lefthand', 'leftforearm'] },
    { region: 'RightArm', includes: ['rightarm', 'r_arm', 'rightshoulder', 'righthand', 'rightforearm'] },
    { region: 'LeftLeg', includes: ['leftleg', 'l_leg', 'leftthigh', 'leftcalf', 'leftfoot'] },
    { region: 'RightLeg', includes: ['rightleg', 'r_leg', 'rightthigh', 'rightcalf', 'rightfoot'] },
  ];

  gltfScene.traverse(obj => {
    if (obj.isMesh) {
      const name = (obj.name || '').toLowerCase();
      for (const rule of REGION_RULES) {
        if (rule.includes.some(k => name.includes(k))) {
          obj.userData.region = rule.region;
          obj.userData.originalMaterial = obj.material;
          break;
        }
      }
    }
  });
}

// Merge shared and sex-specific info for a region
function getInfoFor(sex, region) {
  return [
    ...(cancer_info.shared[region] || []),
    ...((cancer_info[sex] && cancer_info[sex][region]) || [])
  ];
}

export default function Cancer() {

  const base = import.meta.env.BASE_URL || '/'; // to work locally and on GitHub Pages

  const bodyRef = useRef(null);
  const loadModelRef = useRef(null);          // call loader after mount
  const clearHighlightRef = useRef(() => { }); // clear highlight before swap

  const [sex, setSex] = useState('female');   // 'male' | 'female'
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  // keep latest sex inside event handlers
  const sexRef = useRef(sex)
  useEffect(() => { sexRef.current = sex }, [sex])

  const instRef = useRef(null);
  const loadInstRef = useRef(null);        // call loader after mount

  const [inst, setInst] = useState('ct'); // 'ct' | 'mri' | 'mammography' | 'ultrasound' | 'xray'
  const [loadingInst, setLoadingInst] = useState(true);

  // keep latest instrument inside event handlers
  const instTypeRef = useRef(inst)
  useEffect(() => { instTypeRef.current = inst }, [inst])

  useEffect(() => {
    const container = bodyRef.current;
    if (!container) return;

    // scene, camera, renderer setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 1.6, 3.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // lights
    scene.add(new THREE.HemisphereLight(0xffffff, 0x223322, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 0.8);
    key.position.set(2, 3, 4);
    scene.add(key);

    // controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 1.5;
    controls.maxDistance = 6;
    controls.target.set(0, 1.2, 0);

    // model holder
    let currentRoot = new THREE.Group();
    scene.add(currentRoot);

    // raycast and highlight
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const highlightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#89FBC2'),
      emissive: new THREE.Color('#0A9245'),
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.9
    });
    let lastHighlighted = null;

    function clearHighlight() {
      if (lastHighlighted?.mesh) {
        lastHighlighted.mesh.material = lastHighlighted.originalMaterial;
        lastHighlighted = null;
      }
    }
    clearHighlightRef.current = clearHighlight;

    function fitCameraToObject(obj) {
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3(); box.getSize(size);
      const center = new THREE.Vector3(); box.getCenter(center);
      controls.target.copy(center);
      const maxDim = Math.max(size.x, size.y, size.z);
      const fov = THREE.MathUtils.degToRad(camera.fov);
      let dist = Math.abs(maxDim / (2 * Math.tan(fov / 2)));
      dist *= 1.3;
      camera.position.set(center.x, center.y + 0.2, dist);
      camera.lookAt(center);
      controls.update();
    }

    const loader = new GLTFLoader();
    let loadToken = 0; // avoid races on quick toggles

    async function loadModelForSex(sexVal) {
      const myToken = ++loadToken;
      setLoading(true);
      // remove old
      scene.remove(currentRoot);
      currentRoot.traverse(o => { if (o.isMesh) { o.geometry?.dispose(); o.material?.dispose?.(); } });
      currentRoot = new THREE.Group();
      scene.add(currentRoot);

      const url = `${base}models/${sexVal}.glb`;
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (gltf) => {
            if (myToken !== loadToken) return resolve(); // stale load, aborted
            const model = gltf.scene;
            model.traverse(o => {
              if (o.isMesh) {
                o.material = new THREE.MeshStandardMaterial({
                  color: new THREE.Color('#C4FDE0'),
                  metalness: 0,
                  roughness: 0.9
                });
                o.castShadow = o.receiveShadow = false;
              }
            });
            // normalize height
            const box = new THREE.Box3().setFromObject(model);
            const size = new THREE.Vector3(); box.getSize(size);
            const scale = 2 / Math.max(size.y, 1e-3);
            model.scale.setScalar(scale);

            applyRegionTags(model);
            currentRoot.add(model);
            fitCameraToObject(model);
            setLoading(false);
            resolve();
          },
          undefined,
          (err) => { console.error('GLB load error', err); setLoading(false); reject(err); }
        );
      });
    }

    // expose loader to call when model sex changes
    loadModelRef.current = loadModelForSex;

    // pointer handlers
    function onPointerMove(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(currentRoot.children, true);
      const hit = intersects.find(i => i.object.userData.region);
      const isNew = hit && hit.object !== lastHighlighted?.mesh;
      if (isNew) {
        clearHighlight();
        lastHighlighted = { mesh: hit.object, originalMaterial: hit.object.material };
        hit.object.material = highlightMat;
      } else if (!hit) {
        clearHighlight();
      }
    }

    function onClick() {
      if (!lastHighlighted?.mesh) return;
      const region = lastHighlighted.mesh.userData.region;
      if (!region) return;
      const currentSex = sexRef.current; // get current sex for correct descriptions
      const items = getInfoFor(currentSex, region);
      setSelected({ region, items });
    }

    // resize window
    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);

    // animate
    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // initial model
    loadModelForSex(sex);

    // cleanup
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      controls.dispose();
      renderer.dispose();
      scene.traverse(o => {
        if (o.isMesh) { o.geometry?.dispose(); o.material?.dispose?.(); }
      });
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []); // mount once

  // reload model when sex changes
  useEffect(() => {
    clearHighlightRef.current?.();
    setSelected(null);
    loadModelRef.current?.(sex);
  }, [sex]);

  // === Instruments viewer ===
  useEffect(() => {
    const container = instRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.05, 100)
    camera.position.set(0.4, 0.3, 1.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const hemi = new THREE.HemisphereLight(0xffffff, 0x223322, 1.0)
    const key = new THREE.DirectionalLight(0xffffff, 0.9)
    key.position.set(2, 3, 4)
    scene.add(hemi)
    scene.add(key)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.minDistance = 0.3
    controls.maxDistance = 3

    const loader = new GLTFLoader()
    let currentRoot = new THREE.Group()
    scene.add(currentRoot)

    const fitCameraToObject = (obj) => {
      const box = new THREE.Box3().setFromObject(obj)
      const size = new THREE.Vector3(); box.getSize(size)
      const center = new THREE.Vector3(); box.getCenter(center)
      const maxDim = Math.max(size.x, size.y, size.z)
      const fov = THREE.MathUtils.degToRad(camera.fov)
      const dist = Math.abs(maxDim / (2 * Math.tan(fov / 2))) * 1.2
      camera.position.set(center.x, center.y + dist * 0.3, dist)
      camera.lookAt(center)
      controls.target.copy(center)
      controls.update()
    }

    async function loadInstrument(which) {
      setLoadingInst(true)
      scene.remove(currentRoot)
      currentRoot.traverse(o => o.isMesh && (o.geometry?.dispose(), o.material?.dispose?.()))
      currentRoot = new THREE.Group()
      scene.add(currentRoot)

      // tweak lighting per device to make it look nice
      switch (which) {
        case 'mri':
          hemi.intensity = 5
          key.intensity = 1.5
          key.color.set(0x88bbff)
          break
        case 'ct':
          hemi.intensity = 0.8
          key.intensity = 5
          key.color.set(0xffffff)
          break
        case 'xray':
          hemi.intensity = 1.3
          key.intensity = 5
          key.color.set(0xfefefe)
          break
        case 'ultrasound':
          hemi.intensity = 0.7
          key.intensity = 5
          key.color.set(0xfff6e8)
          break
        case 'mammography':
          hemi.intensity = 0.6
          key.intensity = 1.5
          key.color.set(0xffe8d0)
          break
        default:
          hemi.intensity = 1.0
          key.intensity = 0.9
          key.color.set(0xffffff)
          break
      }

      const url = `${base}models/${which}.glb`
      loader.load(url, gltf => {
        const model = gltf.scene
        model.traverse(o => {
          if (o.isMesh) {
            if (!o.material) {
              o.material = new THREE.MeshStandardMaterial({ color: 0xC4FDE0, roughness: 0.6 })
            }
          }
        })
        const box = new THREE.Box3().setFromObject(model)
        const size = new THREE.Vector3(); box.getSize(size)
        const scale = 0.6 / Math.max(size.y || size.x || size.z || 1e-3, 1e-3)
        model.scale.setScalar(scale)
        currentRoot.add(model)
        fitCameraToObject(model)
        setLoadingInst(false)
      }, undefined, (err) => {
        console.error('Instrument GLB load error', err)
        setLoadingInst(false)
      })
    }

    loadInstRef.current = loadInstrument
    loadInstrument(inst)

    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let raf
    const animate = () => {
      raf = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      controls.dispose()
      renderer.dispose()
      scene.traverse(o => {
        if (o.isMesh) { o.geometry?.dispose(); o.material?.dispose?.() }
      })
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }

    }
  }, [])

  useEffect(() => {
    loadInstRef.current?.(inst)
  }, [inst])

  return (

    <section className="section">
      <h1>Families in Vietnam have told us that understanding cancer and cancer treatments can sometimes be difficult. Read below to learn more…</h1>
      <Reveal dir='left' delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', flex: 1, height: '45vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>What Is Cancer?</h2>
          <ul>
            <li>Cancer is a disease of the cells.</li>
            <li>Cells are the basic building blocks of the human body.</li>
            <li>Our bodies are made of many different types of cells.</li>
            <li>Abnormal cells group together and form a lump called a tumor.</li>
            <li>There are two kinds of tumors:
              <ul>
                <li><strong>Benign tumors</strong> are not cancer. They do not spread to other parts of the body.</li>
                <li><strong>Malignant tumors</strong> are cancer. They can spread to other parts of the body.</li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '45vh', minWidth: '350px' }}>
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/vYH4LAufLdM?si=SQLGUpez0sc0gJGv" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </Reveal>

      <Reveal dir="left" delay={2} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="canvas-shell" ref={bodyRef} style={{ flex: 1, height: '65vh', minWidth: '350px' }} />
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'stretch', height: '65vh', minWidth: '350px' }}>
          <h2>Common Cancer Types and Causes</h2>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <div role="group" aria-label="Choose body">
              <button
                className={`btn ${sex === 'female' ? '' : 'btn--outline'}`}
                onClick={() => setSex('female')}
                aria-pressed={sex === 'female'}
              >
                Female
              </button>
              <button
                className={`btn ${sex === 'male' ? '' : 'btn--outline'}`}
                style={{ marginLeft: '.5rem' }}
                onClick={() => setSex('male')}
                aria-pressed={sex === 'male'}
              >
                Male
              </button>
            </div>
            {loading && <span className="tag">Loading model…</span>}
          </div>
          <div style={{ flex: 5, overflow: 'auto' }}>
            {selected ? (
              <>
                <h3 style={{ marginTop: 0 }}>
                  {translation_of_types[selected.region.match(/[A-Z][a-z]+/g).join(' ')]} — {sex === 'female' ? 'Female' : 'Male'}
                </h3>
                {selected.items.length ? (
                  <ul style={{ marginTop: '.5rem' }}>
                    {selected.items.map((it, idx) => (
                      <li key={idx}>
                        <strong>{it.name}</strong>{it.note ? ` — ${it.note}` : ''}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: 'var(--muted)' }}>No information for this region yet…</p>
                )}
                <button className="btn btn--outline" style={{ marginTop: '.75rem' }} onClick={() => setSelected(null)}>
                  Clear selection
                </button>
              </>
            ) : (
              <p style={{ margin: 0, color: 'var(--muted)' }}>
                Hover to highlight a body region. Click a region to see related cancer types and common causes.
              </p>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal dir="right" delay={3} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>

        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '65vh', minWidth: '350px' }}>
          <h2>Diagnosis</h2>
          <div style={{ flex: 1, display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', justifyContent: 'stretch', overflow: 'auto' }}>
            <div style={{ display: 'flex', flexFlow: 'column wrap' }}>
              <button
                className={`btn ${inst === 'ct' ? '' : 'btn--outline'}`}
                onClick={() => setInst('ct')}
              >
                CT/PET scanner
              </button>
              <button
                className={`btn ${inst === 'mammography' ? '' : 'btn--outline'}`}
                onClick={() => setInst('mammography')}
                style={{ marginLeft: '.5rem' }}
              >
                Mammography
              </button>
              <button
                className={`btn ${inst === 'mri' ? '' : 'btn--outline'}`}
                onClick={() => setInst('mri')}
                style={{ marginLeft: '.5rem' }}
              >
                MRI (Magnetic Resonance Imaging)
              </button>
              <button
                className={`btn ${inst === 'ultrasound' ? '' : 'btn--outline'}`}
                onClick={() => setInst('ultrasound')}
                style={{ marginLeft: '.5rem' }}
              >
                Ultrasound
              </button>
              <button
                className={`btn ${inst === 'xray' ? '' : 'btn--outline'}`}
                onClick={() => setInst('xray')}
                style={{ marginLeft: '.5rem' }}
              >
                X‑ray
              </button>
              {loadingInst && <span className="tag" style={{ marginLeft: '.5rem' }}>Loading…</span>}
            </div>
            <p style={{ color: 'var(--muted)' }}>
              Select another device from the list provided. Rotate and zoom the device to explore its structure.
            </p>
            {instrument_info[inst.toLowerCase()]?.map((info, idx) => (
              <p key={idx} style={{ marginTop: '.5rem' }}>
                <strong>{info.description}</strong> — {info.note}
              </p>
            ))}
          </div>

        </div>
        <div className="canvas-shell" ref={instRef} style={{ flex: 1, height: '65vh', minWidth: '350px' }} />
      </Reveal>


      <Reveal dir="left" delay={4} style={{ marginTop: '1%', display: 'flex', flexFlow: 'row wrap', alignItems: 'stretch', justifyContent: 'center' }}>
        <div className="card" style={{ display: 'flex', flexFlow: 'column wrap', alignItems: 'stretch', justifyContent: 'center', flex: 1, height: '55vh', minWidth: '350px' }}>
          <iframe width="100%" height="100%" src="https://www.youtube.com/embed/TGRYL7ltvZA?si=KDDKCBi4HCCOT50C" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
        <div className="card" style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'stretch', flex: 1, height: '55vh', minWidth: '350px', overflow: 'auto' }}>
          <h2>Common Misconceptions About Cancer</h2>
          <p>There are many misconceptions about cancer that can leave you more confused. Below are some common misconceptions you may hear in Vietnam.</p>
          <div className="card" style={{ flex: 1, overflow: 'auto' }}>
            <SlidingCards />
          </div>

        </div>

      </Reveal>
    </section>
  );
}
