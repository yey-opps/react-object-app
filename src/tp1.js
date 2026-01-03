import React, { Component } from "react";

class TP1_constructeur extends Component {


  constructor(props){
    super(props);
    this.nom="Ifigher";
    this.age=18;
    this.groupe={
      nom:"FS201",
      filiere:"FullStack"
    }
    this.listModule=["module1","module2","module3"];
    this.listClient=[
      {
        nom:"Snaaa",
        Tel:'0656345687',
      },

      {
        nom:"Fati",
        Tel:'061719940',
      },
      {
        nom:"Hakim",
        Tel:"0645679835",
      }

    ];
 }
  render() {
    return <div><br/>
      Nom:<b>{this.nom}</b><br/>
      Age:<b>{this.age}</b><br/>
      Groupe:<b>{this.groupe.nom}</b><br/>
      Filiere:<b>{this.groupe.filiere}</b><br/>

      <h1>Liste de modules:</h1>
      <ul>
        {this.listModule.map((M)=>{
          return <li>{M}</li>
        })}
      </ul>
      <h1>Liste de clients:</h1>
      <ul>
        { this.listClient.map((client)=>{
           return <div>
                    <li>NomClient : {client.nom}</li>
                    <li>TelClient: {client.Tel }</li>
                </div>

        }
        )}
      </ul>
    </div>;
  }
}

export default TP1_constructeur;