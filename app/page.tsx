"use client";
import { useState,useEffect } from "react";

export default function Page(){

const [candidats,setCandidats]=useState<any[]>([]);
const [recherche,setRecherche]=useState("");
const [message,setMessage]=useState("");

const [form,setForm]=useState({
prenom:"",
nom:"",
niveau:"",
sexe:"",
experience:"",
poste:"",
date:""
});

const [editIndex,setEditIndex]=useState<number|null>(null);


useEffect(()=>{
const data=localStorage.getItem("candidats");
if(data){
setCandidats(JSON.parse(data));
}
},[]);

useEffect(()=>{
localStorage.setItem("candidats",JSON.stringify(candidats));
},[candidats]);


const handleChange=(e:any)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const ajouterOuModifier=()=>{

if(editIndex!==null){

const list=[...candidats];
list[editIndex]=form;
setCandidats(list);
setEditIndex(null);
setMessage("✅ Candidat modifié avec succès");

}else{

setCandidats([...candidats,form]);
setMessage("✅ Candidat ajouté avec succès");

}

setForm({
prenom:"",
nom:"",
niveau:"",
sexe:"",
experience:"",
poste:"",
date:""
});

setTimeout(()=>setMessage(""),2000);

};


const supprimer=(index:number)=>{

if(confirm("Voulez-vous vraiment supprimer ce candidat ?")){

const list=[...candidats];
list.splice(index,1);
setCandidats(list);

}

};

const modifier=(index:number)=>{
setForm(candidats[index]);
setEditIndex(index);
};

const candidatsFiltres=candidats.filter(c=>
c.prenom.toLowerCase().includes(recherche.toLowerCase()) ||
c.nom.toLowerCase().includes(recherche.toLowerCase())
);


return(

<div style={{
fontFamily:"Arial",
background:"#eef2f7",
minHeight:"100vh"
}}>


<div style={{
background:"#1e3a8a",
color:"white",
padding:"20px",
textAlign:"center",
fontSize:"22px",
fontWeight:"bold"
}}>
Plateforme de Gestion des Candidatures
</div>


<div style={{padding:"40px"}}>


{message && (
<div style={{
background:"#d1fae5",
padding:"10px",
marginBottom:"20px",
borderRadius:"6px"
}}>
{message}
</div>
)}


<input
placeholder="🔎 Rechercher par prénom ou nom"
value={recherche}
onChange={(e)=>setRecherche(e.target.value)}
style={{
padding:"12px",
width:"100%",
marginBottom:"25px",
border:"1px solid #ccc",
borderRadius:"8px"
}}
/>



<div style={{
background:"white",
padding:"25px",
borderRadius:"10px",
boxShadow:"0 6px 15px rgba(0,0,0,0.1)",
marginBottom:"30px"
}}>

<h2 style={{marginBottom:"20px"}}>
{editIndex!==null ? "Modifier un candidat" : "Ajouter un candidat"}
</h2>


<div style={{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"15px"
}}>

<input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} style={input}/>
<input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} style={input}/>
<input name="niveau" placeholder="Niveau d'étude" value={form.niveau} onChange={handleChange} style={input}/>
<input name="sexe" placeholder="Sexe" value={form.sexe} onChange={handleChange} style={input}/>
<input name="experience" placeholder="Expérience professionnelle" value={form.experience} onChange={handleChange} style={input}/>
<input name="poste" placeholder="Poste candidature" value={form.poste} onChange={handleChange} style={input}/>
<input type="date" name="date" value={form.date} onChange={handleChange} style={input}/>

</div>


<button
onClick={ajouterOuModifier}
style={{
marginTop:"20px",
padding:"12px 25px",
background:"linear-gradient(45deg,#2563eb,#1d4ed8)",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"bold",
fontSize:"15px",
boxShadow:"0 4px 10px rgba(0,0,0,0.2)"
}}
>
➕ Ajouter un candidat
</button>

</div>



<table style={{
width:"100%",
borderCollapse:"collapse",
background:"white",
borderRadius:"10px",
overflow:"hidden",
boxShadow:"0 6px 15px rgba(0,0,0,0.1)"
}}>

<thead style={{background:"#2563eb",color:"white"}}>

<tr>
<th style={th}>Prénom</th>
<th style={th}>Nom</th>
<th style={th}>Niveau</th>
<th style={th}>Sexe</th>
<th style={th}>Expérience</th>
<th style={th}>Poste</th>
<th style={th}>Date</th>
<th style={th}>Actions</th>
</tr>

</thead>

<tbody>

{candidatsFiltres.length===0 &&(
<tr>
<td colSpan={8} style={{textAlign:"center",padding:"20px"}}>
Aucun candidat
</td>
</tr>
)}

{candidatsFiltres.map((c,index)=>(
<tr key={index} style={{borderBottom:"1px solid #eee"}}>

<td style={td}>{c.prenom}</td>
<td style={td}>{c.nom}</td>
<td style={td}>{c.niveau}</td>
<td style={td}>{c.sexe}</td>
<td style={td}>{c.experience}</td>
<td style={td}>{c.poste}</td>
<td style={td}>{c.date}</td>

<td style={td}>

<button
onClick={()=>modifier(index)}
style={{
background:"linear-gradient(45deg,#22c55e,#16a34a)",
color:"white",
border:"none",
padding:"8px 14px",
borderRadius:"6px",
marginRight:"6px",
cursor:"pointer",
fontWeight:"bold",
boxShadow:"0 3px 8px rgba(0,0,0,0.2)"
}}
>
✏ Modifier
</button>

<button
onClick={()=>supprimer(index)}
style={{
background:"linear-gradient(45deg,#ef4444,#dc2626)",
color:"white",
border:"none",
padding:"8px 14px",
borderRadius:"6px",
cursor:"pointer",
fontWeight:"bold",
boxShadow:"0 3px 8px rgba(0,0,0,0.2)"
}}
>
🗑 Supprimer
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

);

}

const input={
padding:"10px",
border:"1px solid #ccc",
borderRadius:"6px"
};

const th={
padding:"12px"
};

const td={
padding:"10px",
textAlign:"center"
};