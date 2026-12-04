import {Link} from 'react-router-dom';
export default function Logo(){return <Link className="brand" to="/" aria-label="Vantesla home"><img src="/images/brand/vantesla-logo.svg" alt="Vantesla" width="222" height="58" style={{width:'clamp(170px, 18vw, 222px)',height:'auto',display:'block'}}/></Link>}
