

import { useState } from 'react';
import {View,Text,TextInput, Pressable,FlatList,StyleSheet,} from 'react-native';


type Categorie = 'Cours' | 'Transport' | 'Vie';
type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};

export default function App() {
  const budget = 200;

  const [depenses, setDepenses] = useState<Depense[]>([
  {id: 1,libelle: 'Cahier',montant: 35,categorie: 'Cours',validee: true,},
  {id: 2,libelle: 'Transport',montant: 20,categorie: 'Transport',validee: false,},
  {id: 3,libelle: 'Livre',montant: 120,categorie: 'Cours',validee: true,},
  {id: 4,libelle: 'Café',montant: 15,categorie: 'Vie',validee: false,},
  ]);

  const [libelleSaisie, setLibelleSaisie] = useState('');
  const [montantSaisie, setMontantSaisie] = useState('');
  const [categorieSaisie, setCategorieSaisie] =useState<Categorie>('Cours');
  const [message, setMessage] = useState('');
  const [idEnModification, setIdEnModification] =useState<number | null>(null);
  const [filtre, setFiltre] = useState<'Toutes' | 'En attente'>('Toutes' );
   const [prochainId, setProchainId] = useState(5);

  
  const total = depenses.reduce((somme, d) => somme + d.montant, 0);
  const montantValide = depenses.filter((d) => d.validee)
  .reduce((somme, d) => somme + d.montant, 0);

  const montantAttente = depenses.filter((d) => !d.validee)
    .reduce((somme, d) => somme + d.montant, 0);
   const budgetRestant = budget - total;

  const depensesAffichees =
    filtre === 'Toutes'? depenses: depenses.filter((d) => !d.validee);

  // Réinitialiser le formulaire
  function reinitialiserFormulaire() {
  setLibelleSaisie('');
  setMontantSaisie('');
  setCategorieSaisie('Cours');
  setIdEnModification(null);
  setMessage('');
  }

  
  function enregistrerDepense() {
  const libelle = libelleSaisie.trim();
  const texte = montantSaisie.trim();
if (libelle.length === 0) {setMessage('Saisissez un libellé.');
return;}
if (texte.length === 0) {setMessage('Saisissez un montant.');
return;}


const montantTexte = texte.replace(',', '.');
const parties = montantTexte.split('.');

if (parties.length > 2 ||parties[0].length === 0 ||!parties.every((partie) => 
partie.length > 0 && partie.split('').every((caractere) =>
caractere >= '0' && caractere <= '9'))) {setMessage('Saisissez un montant valide.');
 return;}

if (parties.length === 2 && parties[1].length > 2) {
setMessage('Maximum deux chiffres après la virgule.');
return;}
const montant = Number(montantTexte);
if (!Number.isFinite(montant) || montant <= 0) {
setMessage('Saisissez un montant positif valide.');
return;}

if (idEnModification === null) {


const nouvelleDepense: Depense = {id: prochainId,libelle: libelle,montant: montant,
categorie: categorieSaisie,validee: false,};
setDepenses([...depenses, nouvelleDepense]);
setProchainId(prochainId + 1);} 
else {
  

setDepenses(depenses.map((d) =>d.id === idEnModification ? { ...d,libelle: libelle,
montant: montant,categorie: categorieSaisie,}: d));}
 reinitialiserFormulaire();}

  
function changerStatut(id: number) {setDepenses(depenses.map((d) =>d.id === id
? { ...d, validee: !d.validee }: d)); }

 
function supprimerDepense(id: number) {setDepenses(depenses.filter((d) => 
d.id !== id));
if (idEnModification === id) {reinitialiserFormulaire();}}

  
 function modifierDepense(depense: Depense) {
setIdEnModification(depense.id);
setLibelleSaisie(depense.libelle);
setMontantSaisie(String(depense.montant));
setCategorieSaisie(depense.categorie);
setMessage('');}

 return (
<View style={styles.ecran}>
<Text style={styles.titre}>CampusBudget</Text>
<Text style={styles.sousTitre}>Mes dépenses étudiantes</Text>

{}
<View style={styles.statistiques}>
<Text style={styles.statTexte}> Nombre de dépenses : {depenses.length}</Text>
<Text style={styles.statTexte}>Total : {total} MAD </Text>
<Text style={styles.statTexte}> Validé : {montantValide} MAD</Text>
<Text style={styles.statTexte}>En attente : {montantAttente} MAD</Text>
<Text style={styles.statTexte}>{budgetRestant >= 0? `Budget restant : ${budgetRestant} MAD`
: `Budget dépassé de ${Math.abs(budgetRestant)} MAD`} </Text>
</View>

{}
<TextInput style={styles.champ}
placeholder="Libellé" 
value={libelleSaisie}
onChangeText={setLibelleSaisie}/>

<TextInput
style={styles.champ}
placeholder="Montant en MAD"
value={montantSaisie}
onChangeText={setMontantSaisie} />

<Text style={styles.label}>Catégorie :</Text>
<View style={styles.ligne}>
{([ 'Cours' , 'Transport', 'Vie'] as Categorie[]).map((categorie) => (

<Pressable
key={categorie} style={[styles.boutonCategorie,categorieSaisie === categorie &&
styles.boutonSelectionne,]}
onPress={() => setCategorieSaisie(categorie)}>

<Text style={styles.texteBouton}>{categorie} </Text>
</Pressable>))}
</View>{message !== '' && (
<Text style={styles.erreur}>{message}</Text>)}

<Pressable 
style={styles.boutonPrincipal}
onPress={enregistrerDepense}>
<Text style={styles.texteBouton}> {idEnModification === null ?
 'Ajouter': 'Enregistrer'}</Text>

</Pressable>
{idEnModification !== null && (
<Pressable
style={styles.boutonAnnuler}
onPress={reinitialiserFormulaire}>
          
<Text style={styles.texteBouton}>Annuler</Text> </Pressable>)}

 {}
<View style={styles.ligne}>

<Pressable
style={[styles.boutonFiltre,
filtre === 'Toutes' && styles.boutonSelectionne,]}
onPress={() => setFiltre('Toutes')} >
<Text style={styles.texteBouton}>Toutes</Text>
</Pressable>
<Pressable
style={[
styles.boutonFiltre,
filtre === 'En attente' &&styles.boutonSelectionne,]}
onPress={() => setFiltre('En attente')}>
<Text style={styles.texteBouton}>En attente</Text>
</Pressable>
</View>

{}
<FlatList
style={styles.liste}
data={depensesAffichees}
keyExtractor={(item) => String(item.id)}
ListEmptyComponent={
   <Text style={styles.messageVide}> Aucune dépense à afficher.</Text>}
  renderItem={({ item }) => (
<View style={styles.carte}>
<Text style={styles.nomDepense}>{item.libelle} : {item.montant} MAD</Text>

<Text style={styles.details}>
{item.categorie} |{' '}
{item.validee ? 'Validée' : 'En attente'}</Text>

<View style={styles.ligne}>
<Pressable style={styles.boutonAction} onPress={() => changerStatut(item.id)}>
<Text style={styles.texteAction}>{item.validee ? 'En attente' : 'Valider'}</Text>
</Pressable>

<Pressable style={styles.boutonAction} onPress={() => modifierDepense(item)}>

<Text style={styles.texteAction}>Modifier</Text></Pressable>

<Pressable style={styles.boutonAction} onPress={() => supprimerDepense(item.id)}>
<Text style={styles.texteAction}>Supprimer</Text>
</Pressable>

</View>
</View>)} />
</View>);}

const styles = StyleSheet.create({
  ecran: {
flex: 1,backgroundColor: 'white',padding: 16,paddingTop: 45,},

titre: {
fontSize: 35,fontWeight: 'bold',textAlign: 'center',color: 'maroon',fontStyle: 'italic',
  },

sousTitre: {
textAlign: 'center',marginBottom: 15,color: 'blac',fontStyle: 'italic',
fontWeight: 'bold',},

statistiques: {
  backgroundColor: 'lightblue',padding: 12,borderRadius: 10,marginBottom: 12,
  fontStyle: 'italic',},

  statTexte: {
  fontSize: 17,marginBottom: 4,color: 'green',},

  champ: {
backgroundColor: 'white',borderWidth: 1,borderColor: 'green',borderRadius: 8,
padding: 10, marginBottom: 8,},

label: {
marginBottom: 7,fontWeight: 'bold',fontStyle: 'italic',},

ligne: {
flexDirection: 'row',justifyContent: 'space-between',gap: 6,marginBottom: 10,},

boutonCategorie: {
flex: 1,backgroundColor: 'pink',padding: 9,borderRadius: 8,alignItems: 'center',},

boutonSelectionne: {
  backgroundColor: 'purple',},

boutonPrincipal: {
backgroundColor: 'purple',padding: 12,borderRadius: 8,alignItems: 'center',marginBottom: 8,
},

boutonAnnuler: {
backgroundColor: 'orange',padding: 10,borderRadius: 8,alignItems: 'center',marginBottom: 8,
},

boutonFiltre: {
flex: 1,backgroundColor: 'green',padding: 10,borderRadius: 8,alignItems: 'center',},

texteBouton: {
color: 'white',fontWeight: 'bold',fontStyle: 'italic',},

erreur: {
color: 'red',marginBottom: 10,},

liste: {  flex: 2, },

carte: {
backgroundColor: 'white', borderWidth: 1, borderColor: 'green', borderRadius: 10,padding: 12,
marginBottom: 10, },

nomDepense: {
fontSize: 16,fontWeight: 'bold',color: 'blac', fontStyle: 'italic', },

details: {
color: 'blac', marginTop: 4, marginBottom: 10,},

boutonAction: {
flex: 1, backgroundColor: '', padding: 8, borderRadius: 6, alignItems: 'center', },

texteAction: {
fontSize: 12,color: 'blue', fontWeight: 'bold', },

messageVide: {
textAlign: 'center', marginTop: 20, color: 'gray',},
});
