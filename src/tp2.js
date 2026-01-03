import React, { Component } from "react";
class TP2 extends Component {

  constructor(props){
    super(props)
    this.ListEtudiant=[
      {nom:"Ifigher",
       prenom:"Fatima Ez-zahra",
       groupe:"FS201",
       fillier:"FullStack",
       notes:[
        {
          module:"Java Script",
          note:15,
          coif:3,
          Total:0,
        },
        {
          module:"PHP",
          note:14,
          coif:3,
          Total:0,
        },
        {
          module:"Mongodb",
          note:16,
          coif:2,
          Total:0,
        }
      

       ]
      
      },
      {nom:"rhari",
       prenom:"yasmina",
       groupe:"FS201",
       fillier:"FullStack",
       notes:[
        {
          module:"Java Script",
          note:14,
          coif:3,
          Total:0,
        },
        {
          module:"PHP",
          note:15,
          coif:3,
          Total:0,
        },
        {
          module:"Mongodb",
          note:16,
          coif:2,
          Total:0,
        }
      

       ]
      },
      {nom:"sarsa",
      prenom:"sarah",
      groupe:"FS201",
      fillier:"FullStack",
      notes:[
        {
          module:"Java Script",
          note:14,
          coif:3,
          Total:0,
        },
        {
          module:"PHP",
          note:14,
          coif:3,
          Total:0,
        },
        {
          module:"Mongodb",
          note:15,
          coif:2,
          Total:0 ,
        }
      

       ]
     },
    ]
  }
  render() {
    return <div>
       <ul>
        { this.ListEtudiant.map((etud,i)=>{
           return <div key={i}>
            <h3>+Etudiant{i +1}:</h3>
            <li>Nom  : {etud.nom}</li>
            <li>Prenom: {etud.prenom }</li>
            <li>Groupe: {etud.groupe }</li>
            <li>Fillier: {etud.fillier }</li>
            <h3>Les Notes:</h3>
            <table className="table">
              <tr className="tr">
                <th>Module</th>
                <th>Note</th>
                <th>Coef</th>
                <th>Total</th>
              </tr>
              
                {etud.notes.map((eletab) =>{
                  return <tr>
                   <td>{eletab.module}</td>

                  <td>{eletab.note}</td>
                  <td>{eletab.coif}</td>
                  <td>{eletab.note*eletab.coif}</td>

                  </tr>
                }
      
                )}
            
            </table>
          </div>

        }
        )}
      </ul>


    </div>;
  }
}

export default TP2;