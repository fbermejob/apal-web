
const events=[{n:'10K Arroyo',f:'15/09/2026'},{n:'Media Maratón',f:'22/10/2026'}];
export default function App(){
return <div>
<header className='header'><div className='logo'>APAL</div><nav><a>Inicio</a><a>Club</a><a>Noticias</a><a>Eventos</a><a>Galería</a><a>Contacto</a></nav></header>
<section className='hero'><h1>Atletas Populares de Arroyo de la Luz</h1><p>Corriendo juntos hacia nuevas metas</p><div><button>Hazte Socio</button><button>Inscríbete</button></div></section>
<section className='section'><h2>Quiénes Somos</h2><div className='grid'><article className='card'><h3>Historia</h3></article><article className='card'><h3>Misión</h3></article><article className='card'><h3>Valores</h3></article></div></section>
<section className='section alt'><h2>Estadísticas</h2><div className='grid'><div className='card'>250+ Socios</div><div className='card'>120+ Atletas</div><div className='card'>900+ Carreras</div><div className='card'>180+ Podios</div></div></section>
<section className='section'><h2>Eventos</h2><div className='grid'>{events.map(e=><div className='card' key={e.n}><h3>{e.n}</h3><p>{e.f}</p></div>)}</div></section>
<section className='section'><h2>Noticias</h2><div className='grid'><div className='card'>Nueva temporada</div><div className='card'>Resultados recientes</div></div></section>
<section className='section'><h2>Patrocinadores</h2><div className='grid'><div className='card'>Logo Sponsor</div></div></section>
<section className='section'><h2>Contacto</h2><form className='card'><input placeholder='Nombre'/><input placeholder='Email'/><textarea placeholder='Mensaje'></textarea></form></section>
<footer className='footer'>© APAL</footer></div>
}
