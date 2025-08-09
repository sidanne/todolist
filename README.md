My TodoList (Spring Boot + React + MySQL)
Une TodoList full-stack : API Spring Boot + React (recherche, filtres, tri, édition, notifications, thème clair/sombre).

Aperçu rapide
Stats en haut (Total / Actives / Terminées)

Ajout avec priorité (Low/Medium/High) et échéance

Recherche 🔎, filtres (Tous/Actifs/Terminés), tri (Création/Priorité/Échéance/Statut)

Édition inline (double-clic), suppression, “Effacer terminés”

Notifications (react-toastify), thème sombre/clair

Prérequis
Java 17+ (21 ok), Maven

Node 18+, npm

MySQL 8 (BDD: todolist)

Config backend
src/main/resources/application.properties

properties
Copier
Modifier
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/todolist?serverTimezone=UTC
spring.datasource.username=YOUR_USER
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.open-in-view=false
Lancer en local
Backend
bash
Copier
Modifier
./mvnw spring-boot:run
# API: http://localhost:8080
Frontend
bash
Copier
Modifier
cd frontend-todo
npm install
npm start
# App: http://localhost:3000
Le package.json du front contient "proxy": "http://localhost:8080" pour appeler l’API sans CORS.

Endpoints principaux (API)
GET /api/todos — liste

POST /api/todos — créer { text, priority?, dueDate? }

PUT /api/todos/{id} — mettre à jour { text, completed, priority, dueDate }

PATCH /api/todos/{id}/toggle — changer le statut

DELETE /api/todos/{id} — supprimer

DELETE /api/todos/completed — supprimer toutes les terminées

GET /api/todos/count/active — nombre de tâches actives

Structure (extrait)
css
Copier
Modifier
todolist-backend/
├─ frontend-todo/ (React)
│  └─ src/components/TodoList.js
│  └─ src/services/todoService.js
└─ src/main/java/com/todolist/
   ├─ config/WebConfig.java (CORS)
   ├─ controller/TodoController.java
   ├─ model/Todo.java (text, completed, createdAt, priority, dueDate)
   ├─ repository/TodoRepository.java
   └─ service/TodoService.java
Scripts utiles
Backend: ./mvnw clean package

Frontend: npm run build (dans frontend-todo)

Déploiement (simple)
Frontend: Vercel / Netlify (racine: frontend-todo, build: npm run build, dossier: build)

Backend: Render / Railway (commande: java -jar target/*-SNAPSHOT.jar, vars DB MySQL)
