import "./studentform.css";
import { useState } from "react";

function StudentForm({onAjouterEtudiant,etudiantAModifier,onModifierEtudiant,}){
    //const[nom, setNom]=useState(etudiantAModifier?.nom || "");
    //const[prenom, setPrenom]=useState(etudiantAModifier?.prenom || "");
    //const[email, setEmail]=useState(etudiantAModifier?.email || "");
    //const[telephone, setTelephone]=useState(etudiantAModifier?.telephone || "");
    //const[filiere, setFiliere]=useState(etudiantAModifier?.filiere || "");
    //const[anneedetude, setAnneeEtude]=useState(etudiantAModifier?.anneedetude || "");
    //const[image, setImage]=useState(etudiantAModifier?.image || "");
const[FormData ,setFormData]=useState({
      nom: etudiantAModifier?.nom || "",
      prenom:  etudiantAModifier?.prenom ||"",
      email:  etudiantAModifier?.email ||"",
      telephone: etudiantAModifier?.telephone || "",
      filiere: etudiantAModifier?.filiere || "",
      anneedetude: etudiantAModifier?.anneedetude || "",
      image: etudiantAModifier?.image || ""
    });
    const [erreurs, setErreurs]= useState({});
    function validerFormulaire(){
      const nouvellesErreurs ={};
      if(!FormData.nom.trim()){
        nouvellesErreurs.nom="Nom est obligatoire";
      }
      if(!FormData.prenom.trim()){
        nouvellesErreurs.prenom="Prénom est obligatoire";
      }
      if(!FormData.email.trim()){
        nouvellesErreurs.email="Email est obligatoire";
      }
      if(!FormData.telephone.trim()){
        nouvellesErreurs.telephone="téléphone est obligatoire";
      }
      if(!FormData.filiere.trim()){
        nouvellesErreurs.filiere="Filière est obligatoire";
      }
      if(!FormData.anneedetude.trim()){
        nouvellesErreurs.anneedetude="L'annèe d'etude est obligatoire";
      }
      if(!FormData.image.trim()){
        nouvellesErreurs.image="Image est obligatoire";
      }
      setErreurs(nouvellesErreurs);
      return Object.keys(nouvellesErreurs).length===0;
    }

    function handleSubmit(e) {
      e.preventDefault();
      const nouvelEtudiant={
        nom: FormData.nom,
        prenom: FormData.prenom,
        email:FormData.email,
        telephone: FormData.telephone,
        filiere: FormData.filiere,
        anneedetude: FormData.anneedetude,
        image: FormData.image,
      };
      console.log("Nouvel étudiant ajouté: ",nouvelEtudiant);
      if(!validerFormulaire()){
        return;
      }
      if (etudiantAModifier){
        onModifierEtudiant({
          ...etudiantAModifier,
          ...nouvelEtudiant,
        });
      }else{
        onAjouterEtudiant(nouvelEtudiant);
      }
    }
  

    return(
        <>
        <h1>{etudiantAModifier ? "Modifier l'étudiant" :"Ajouter Un Etudiant"}</h1>
        
        <form onSubmit={handleSubmit} className="student-form">
          <div className="champ">
            <label htmlFor="nom">Nom:</label>
            <input
            type="text"
            id="nom"
            name="nom"
            placeholder="Saisir votre nom"
            value={FormData.nom}
            onChange={(e)=> setFormData({...FormData, nom:e.target.value })}
            required
           />
           {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
          </div>

      <div className="champ">
        <label htmlFor="prenom">Prenom:</label>
        <input
          type="text"
          id="prenom"
          name="prenom"
          placeholder="Saisir votre prenom"
          value={FormData.prenom}
          onChange={(e)=> setFormData({...FormData, prenom:e.target.value})}
          required
        />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
      </div>

      <div className="champ"> 
        <label htmlFor="email">email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Siasir votre email"
          value={FormData.email}
          onChange={(e)=> setFormData({...FormData, email:e.target.value})}
          required
        />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
      </div>

      <div className="champ">
        <label htmlFor="telephone">telephone</label>
        <input
         type="number"
         id="telephone"
         name="teleohone"
         placeholder="Siasir votre numero du telephone"
         value={FormData.telephone}
         onChange={(e)=> setFormData({...FormData, telephone:e.target.value})}
         required
        />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
        </div>  
        
        <div className="champ">
          <label htmlFor="filiere">filiere:</label>
          <select value={FormData.filiere} onChange={(e)=> setFormData({...FormData, filiere:e.target.value})}>
            <option value="">Choisir une filiere</option>
            <option value="GLSI">GLSI</option>
            <option value="DSI">DSI</option>
            <option value="RSI">RSI</option>
          </select>
          {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
        </div>

        <div className="champ">
        <label htmlFor="anneedetude">annee d'etude:</label>
        <input
        type="text"
        id="anneedetude"
        name="anneedetude"
        placeholder="Saisir l'année d'etude"
        value={FormData.anneedetude}
        onChange={(e)=> setFormData({...FormData, anneedetude:e.target.value})}
        required
        />
        {erreurs.anneedetude && <p className="error-msg">{erreurs.anneedetude}</p>}
        </div>

        <div className="champ">
         <label htmlFor="image">image:</label>
         <input
          type="file"
          id="image"
          accept="image/*"
          onChange={(e) =>{
            const fichier = e.target.files[0];

            if (fichier){
              setFormData({...FormData, image:URL.createObjectURL(fichier)});
            }
          }}
        />
        {erreurs.image && <p className="error-msg">{erreurs.image}</p>}
        </div>
        
    <button type="submit" className="btn-submit">{etudiantAModifier ? "Modifier" : "Ajouter"}</button>
    <button type="reset">Réinitialiser</button>
    </form>
</>
    );
}
export default StudentForm;