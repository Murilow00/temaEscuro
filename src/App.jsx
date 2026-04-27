import { useState } from "react";
import TemaDinamico from "./components/TemaDinamico";
import styles from "./App.module.css";

function App() {
  
  const [modoEscuro, setModoEscuro] = useState(false);

  const alternarTema = () => {
    setModoEscuro(!modoEscuro);
  };

  return (
    
    <div className={`${styles.appWrapper} ${modoEscuro ? styles.bgDark : styles.bgLight}`}>
      
      
      <header className={`${styles.topBar} ${modoEscuro ? styles.topBarDark : styles.topBarLight}`}>
        <h1>Configurações de Interface</h1>
      </header>

      <main className={styles.conteudoPrincipal}>
        
        <TemaDinamico modoEscuro={modoEscuro} alternarTema={alternarTema} />
      </main>

      
      <footer className={`${styles.rodape} ${modoEscuro ? styles.rodapeDark : styles.rodapeLight}`}>
        <p>Prática de React: Hooks e Estilização Condicional</p>
      </footer>
    </div>
  );
}

export default App;