
import "./App.css";
import Header from "./assets/components/header.jsx";
import Footer from "./assets/components/footer.jsx";
import Navbar from "./assets/components/navbar.jsx";
import StudentCard from "./assets/components/studentcard.jsx";
import StudentForm from  "./assets/components/studentform.jsx";
import tsts from "./assets/tsts.jpg";
import { useState } from "react";

function App() {

  const[etudiantAModifier,setEtudiantAModifier]=useState(null);
  const [recherche, setRecherche] = useState("");
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      prenom: "slim",
      nom: "boubaker",
      email: "slimboubaker@gmail.com",
      telephone: "33333333",
      filiere: "GLSI",
      annee: "2026-2027",
      groupe: "GLSI2A",
      ville: "Tunis",
      img: tsts,
    },
    {
      id: 2,
      prenom: "walaa",
      nom: "ben salem",
      email: "walaabslm11@gmail.com",
      telephone: "88888888",
      filiere: "genie logiciel et systemes d'information",
      groupe: "GLSI2A",
      annee: "2026-2027",
      ville: "mahdia",
      img: tsts,
    },
  ]);

  function ajouterEtudiant() {
    const nouvelEtudiant = {
      nom: "ben salem",
      prenom: "rined",
      email: "rinedrined1@gmail.com",
      telephone: "+21699999999",
      filiere: "genie logiciel et systeme information",
      annee: "2eme annee",
      groupe: "glsi2",
      ville: "sfax",
      img: tsts,
    };

    setEtudiants([...etudiants, nouvelEtudiant]);
  }
    function ajouterEtudiant(nouvelEtudiant){
    const etudiantAvecId ={
      ...nouvelEtudiant,
      id:Date.now()
    };
    setEtudiants((anciensEtudiants)=>[...anciensEtudiants,etudiantAvecId]);
  }
  function SupprimerEtudiant(id){
    setEtudiants(etudiants.filter((etudiant)=>
      etudiant.id!==id))
  }

  
  function modifierEtudiant(etudiant){
    setEtudiantAModifier(etudiant);
  }
  function enregistrerModification(etudiantModifie) {
  setEtudiants((anciensEtudiants) =>
    anciensEtudiants.map((etudiant) =>
      etudiant.id === etudiantAModifier.id
        ? { ...etudiantModifie, id: etudiant.id }
        : etudiant,
    ),
  );

  setEtudiantAModifier(null);
}
  const etudiantsFiltres=etudiants.filter(
       (etudiant) =>
         etudiant.filiere.toLowerCase().includes(recherche.toLocaleLowerCase()),
      )

  return (
    <>
      <header className="app-header">
        <Header />
      </header>

      <Navbar />
      <input
        type="text"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />
      <StudentForm
      onAjouterEtudiant={ajouterEtudiant}
      etudiantAModifier={etudiantAModifier}
      onModifierEtudiant={enregistrerModification}/>
      <div className="actions">
        <button onClick={ajouterEtudiant}>
          + Ajouter un étudiant
        </button>
      </div>

      <main className="container">
        {etudiants.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            id={student.id}
            prenom={student.prenom}
            nom={student.nom}
            email={student.email}
            telephone={student.telephone}
            filiere={student.filiere}
            groupe={student.groupe}
            ville={student.ville}
            annee={student.annee}
            img={student.img}
            onsupprime={SupprimerEtudiant}
            onModifier={()=> modifierEtudiant(student)}
          />
        ))}
      </main>
      <Footer />
    </>
  );
}
export default App;