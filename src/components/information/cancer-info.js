export const cancer_info = {
  shared: {
    Head: [
      {
        name: 'Brain tumor (primary or metastatic)',
        note: 'Symptoms include persistent headache, nausea, vomiting, seizures, weakness or numbness on one side of the body, changes in personality or memory, and vision loss. Metastatic tumors often originate from the lungs, breast, or melanoma.'
      },
      {
        name: 'Head and neck cancer (mouth, throat, larynx, nasal sinuses)',
        note: 'Often related to smoking, alcohol consumption, and HPV infection. Symptoms may include persistent hoarseness, non-healing mouth ulcers, difficulty swallowing, chronic sore throat, or neck lumps.'
      }
    ],
    Chest: [
      {
        name: 'Lung cancer',
        note: 'One of the most common cancers. High risk in smokers and those exposed to asbestos or air pollution. Symptoms: persistent cough, coughing up blood, shortness of breath, chest pain, weight loss, fatigue. Low-dose CT screening is recommended for high-risk groups.'
      }
    ],
    Abdomen: [
      {
        name: 'Colorectal cancer',
        note: 'Can be prevented and detected early through colonoscopy or stool occult blood tests. Symptoms include rectal bleeding, changes in bowel habits (diarrhea or constipation), abdominal pain, weight loss, and unexplained anemia.'
      },
      {
        name: 'Liver cancer',
        note: 'Common in people with chronic hepatitis B or C or cirrhosis. Signs: jaundice, fatigue, weight loss, pain or fullness in the right upper abdomen, or abdominal swelling from ascites. Regular ultrasound and AFP testing aid early detection.'
      },
      {
        name: 'Pancreatic cancer',
        note: 'Usually diagnosed late due to vague symptoms. Higher risk in smokers, those with chronic pancreatitis, obesity, or family history. Symptoms: jaundice, back or abdominal pain, loss of appetite, rapid weight loss.'
      }
    ],
    Pelvis: [
      {
        name: 'Bladder cancer',
        note: 'Typical symptom is blood in urine (sometimes painless). Other symptoms: urgency, frequent urination, lower abdominal pain. Smoking is the main risk factor.'
      },
      {
        name: 'Rectal cancer',
        note: 'Part of the colorectal cancer spectrum, with symptoms such as rectal bleeding, altered stool, a feeling of incomplete evacuation, and weight loss.'
      }
    ],
    LeftArm: [
      {
        name: 'Soft tissue sarcoma in the left arm',
        note: 'A rare cancer of connective tissue (muscle, fat, blood vessels, nerves). Symptoms: painless lump that gradually enlarges. Diagnosed by MRI and biopsy.'
      }
    ],
    RightArm: [
      {
        name: 'Soft tissue sarcoma in the right arm',
        note: 'Similar to the left arm — a malignant tumor of soft tissue. Early detection and complete surgical removal are important, sometimes combined with radiation or chemotherapy depending on histology.'
      }
    ],
    LeftLeg: [
      {
        name: 'Soft tissue/bone sarcoma in the left leg',
        note: 'Includes Ewing’s sarcoma and osteosarcoma, often in young patients. Symptoms: bone pain, swelling, limited movement. Diagnosed via X-ray and biopsy.'
      }
    ],
    RightLeg: [
      {
        name: 'Soft tissue/bone sarcoma in the right leg',
        note: 'Similar to the left leg — may be osteosarcoma or Ewing’s sarcoma. Treatment often combines surgery, chemotherapy, and radiotherapy.'
      }
    ]
  },
  male: {
    Chest: [
      {
        name: 'Male breast cancer (rare)',
        note: 'Accounts for a small percentage but can be dangerous. Signs: painless lump in the breast, possibly nipple retraction or discharge. Risk increases with BRCA2 mutation or family history.'
      }
    ],
    Pelvis: [
      {
        name: 'Prostate cancer',
        note: 'Discuss PSA testing based on age and risk factors. Symptoms can include difficulty urinating, frequent urination, or nocturia, but sometimes there are no symptoms. Progresses slowly in many cases but can spread to bones if detected late.'
      }
    ]
  },
  female: {
    Chest: [
      {
        name: 'Breast cancer',
        note: 'The most common cancer in women. Screening by mammography according to age and risk. Signs: hard painless lump, skin changes, nipple retraction or discharge. Self-examination helps early detection.'
      }
    ],
    Pelvis: [
      {
        name: 'Cervical cancer',
        note: 'Effectively preventable with HPV vaccination and regular screening (Pap smear, HPV test). Symptoms may include postcoital bleeding or abnormal vaginal discharge.'
      },
      {
        name: 'Ovarian cancer',
        note: 'Often asymptomatic in early stages. May cause bloating, gas, weight loss, or frequent urination. Family BRCA1/2 mutations increase risk.'
      },
      {
        name: 'Endometrial cancer',
        note: 'Characteristic sign: vaginal bleeding after menopause. Risk increases in obese women, those with infertility history, or long-term unopposed estrogen use.'
      }
    ]
  }
}
