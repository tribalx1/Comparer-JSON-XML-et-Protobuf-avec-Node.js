const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');

// Charger le fichier de définition Protobuf depuis employee.proto
const root = protobuf.loadSync('employee.proto');
const EmployeeList = root.lookupType('Employees');

// Initialiser un tableau pour stocker les données des employés
const employees = [];

// Ajouter les employés au tableau
employees.push({
  id: 1,
  name: 'Ali',
  salary: 9000
});

employees.push({
  id: 2,
  name: 'Kamal',
  salary: 22000
});

employees.push({
  id: 3,
  name: 'Amal',
  salary: 23000
});

// Préparer l'objet racine pour la sérialisation
let jsonObject = { employee: employees };

// ---------- Sérialisation JSON ----------

// Encoder les données en format JSON
console.time('JSON encode');
let jsonData = JSON.stringify(jsonObject);
console.timeEnd('JSON encode');

// Décoder les données depuis le format JSON
console.time('JSON decode');
let jsonDecoded = JSON.parse(jsonData);
console.timeEnd('JSON decode');

// ---------- Sérialisation XML ----------

// Configuration des paramètres de conversion JSON vers XML
const options = {
  compact: true,
  ignoreComment: true,
  spaces: 0
};

// Transformer les données en format XML avec élément racine
console.time('XML encode');
let xmlData = "<root>\n" + convert.json2xml(jsonObject, options) + "\n</root>";
console.timeEnd('XML encode');

// Décoder les données depuis le format XML
console.time('XML decode');
let xmlJson = convert.xml2json(xmlData, { compact: true });
let xmlDecoded = JSON.parse(xmlJson);
console.timeEnd('XML decode');

// ---------- Sérialisation Protobuf ----------

// Valider la structure des données par rapport au schéma Protobuf
let errMsg = EmployeeList.verify(jsonObject);
if (errMsg) {
  throw Error(errMsg);
}

// Créer une instance de message Protobuf
console.time('Protobuf encode');
let message = EmployeeList.create(jsonObject);

// Encoder le message en format binaire Protobuf
let buffer = EmployeeList.encode(message).finish();
console.timeEnd('Protobuf encode');

// Décoder les données depuis le format binaire Protobuf
console.time('Protobuf decode');
let decodedMessage = EmployeeList.decode(buffer);
let protoDecoded = EmployeeList.toObject(decodedMessage);
console.timeEnd('Protobuf decode');

// ---------- Sauvegarde des fichiers ----------

// Écrire les données sérialisées dans des fichiers respectifs
fs.writeFileSync('data.json', jsonData);
fs.writeFileSync('data.xml', xmlData);
fs.writeFileSync('data.proto', buffer);

// ---------- Analyse de la taille des fichiers ----------

// Récupérer la taille de chaque fichier en octets
const jsonFileSize = fs.statSync('data.json').size;
const xmlFileSize = fs.statSync('data.xml').size;
const protoFileSize = fs.statSync('data.proto').size;

// Afficher les résultats de l'analyse des tailles
console.log(`Taille de 'data.json' : ${jsonFileSize} octets`);
console.log(`Taille de 'data.xml'  : ${xmlFileSize} octets`);
console.log(`Taille de 'data.proto': ${protoFileSize} octets`);
