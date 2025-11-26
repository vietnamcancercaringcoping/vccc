import { Link } from "react-router-dom";
export default function Footer() {
  const base = import.meta.env.BASE_URL || '/'; // to work locally and on GitHub
  return (
    <footer className="footer">
      <div className="container">
        © Copyright {new Date().getFullYear()} · Chăm Sóc Bệnh Nhân Ung Thư
      </div>
      <div style={{display: 'flex', justifyContent:'space-around', marginTop:'2%'}}>
        <Link to='/about'><img width='75px' height='75px' src={`${base}/images/logos/global.jpeg`}/></Link>
        <Link to='/about'><img width='75px' height='75px' src={`${base}/images/logos/hanoi.jpeg`}/></Link>
        <Link to='/about'><img width='75px' height='75px' src={`${base}/images/logos/queens.jpeg`}/></Link>
      </div>
    </footer>
  )
}
