import "./App.css";

export default function App() {
  return (
    <div className="main">

    <div className="card">

      <div className="img">
      <img
        src="https://cdn-icons-png.flaticon.com/512/4792/4792950.png"
        alt="Foto de perfil"
        className="profile-img"
        width="150px"
      />
      </div>

      <h2>Marcelo josé</h2>

      <p>Desenvolvedor Front-end obrigado a utilizar <br/> React e CSS.</p>

      <button className="btn">Seguir</button>
    </div>
    </div>
  );
}