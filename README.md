# Ejercicio realizado en 2ºDAW

### Para ver la página en la nube, usa este enlace https://ejercicioevaluativo2.onrender.com (Tardará un poco en iniciar el servidor)

Proyecto desarrollado en **Java con Spring Boot** que implementa una API REST y utiliza una base de datos PostgreSQL para la persistencia de la información.

## Tecnologías utilizadas

### Java

El lenguaje principal utilizado para desarrollar la aplicación es **Java**.

Java se utiliza para implementar:

* Las entidades del proyecto.
* Los controladores REST.
* La lógica de negocio.
* Los servicios.
* Los repositorios.
* La comunicación con la base de datos.

---

### Spring Boot

El proyecto utiliza **Spring Boot** como framework principal para desarrollar el backend.

Spring Boot permite crear y ejecutar la aplicación de forma sencilla y proporciona las herramientas necesarias para desarrollar una API REST.

Entre los componentes utilizados se encuentran:

* **Spring Web** para crear los endpoints de la API REST.
* **Spring Data JPA** para acceder y gestionar los datos almacenados en la base de datos.
* **Hibernate** como implementación de JPA para realizar el mapeo entre las clases Java y las tablas de la base de datos.

---

### API REST

La aplicación expone diferentes endpoints HTTP mediante una **API REST**.

Los controladores permiten realizar operaciones utilizando métodos HTTP como:

* `GET` para consultar información.
* `POST` para crear nuevos recursos.
* `PUT` para modificar información existente.
* `DELETE` para eliminar recursos.

Los datos intercambiados entre el cliente y el servidor se representan principalmente en formato **JSON**.

---

### PostgreSQL

El proyecto utiliza **PostgreSQL** como sistema gestor de base de datos relacional.

PostgreSQL se encarga de almacenar de forma persistente la información utilizada por la aplicación.

La conexión entre Spring Boot y PostgreSQL se configura mediante el archivo:

```text
application.properties
```

En él se definen parámetros como:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/nombre_base_datos
spring.datasource.username=usuario
spring.datasource.password=contraseña
```

---

### Spring Data JPA

Para acceder a la base de datos se utiliza **Spring Data JPA**.

Los repositorios permiten realizar operaciones sobre las entidades sin necesidad de escribir manualmente gran parte de las consultas SQL.

Por ejemplo:

```java
public interface WorldRepository extends JpaRepository<World, Long> {
}
```

Gracias a `JpaRepository` se obtienen automáticamente operaciones como:

```text
findAll()
findById()
save()
deleteById()
```

---

### Hibernate

**Hibernate** se utiliza como ORM (*Object Relational Mapping*).

Su función es relacionar los objetos Java con las tablas de PostgreSQL.

Las clases que representan datos de la aplicación pueden convertirse en entidades mediante anotaciones como:

```java
@Entity
@Table
@Id
@GeneratedValue
```

Esto permite trabajar con objetos Java mientras Hibernate se encarga de generar y ejecutar las operaciones necesarias sobre la base de datos.

---

### Maven

El proyecto utiliza **Maven** como herramienta de gestión de dependencias y construcción.

La configuración del proyecto y sus dependencias se encuentran en:

```text
pom.xml
```

Maven se encarga de descargar y gestionar automáticamente las librerías necesarias para ejecutar la aplicación.

También permite ejecutar operaciones como:

```bash
mvn clean
```

```bash
mvn compile
```

```bash
mvn test
```

```bash
mvn spring-boot:run
```

---

### JSON

**JSON** es el formato utilizado para intercambiar datos con la API REST.

Ejemplo de una respuesta de la API:

```json
{
  "id": 1,
  "name": "World 1"
}
```

Spring Boot realiza automáticamente la conversión entre objetos Java y JSON.

---

### Git

Se utiliza **Git** como sistema de control de versiones.

Permite mantener un historial de los cambios realizados durante el desarrollo del proyecto.

Algunos comandos utilizados son:

```bash
git status
git add .
git commit -m "mensaje"
git push
```

---

### GitHub

El código fuente del proyecto se almacena en **GitHub**.

Repositorio:

```text
https://github.com/Jesus-dfb/ejercicioEvaluativo2
```

GitHub permite mantener una copia remota del proyecto, consultar el historial de cambios y trabajar con Git desde diferentes equipos.

---

## Resumen de tecnologías

| Tecnología      | Uso                                   |
| --------------- | ------------------------------------- |
| Java            | Lenguaje principal del proyecto       |
| Spring Boot     | Framework del backend                 |
| Spring Web      | Desarrollo de la API REST             |
| Spring Data JPA | Acceso a la base de datos             |
| Hibernate       | Mapeo objeto-relacional               |
| PostgreSQL      | Base de datos                         |
| Maven           | Gestión de dependencias y compilación |
| JSON            | Intercambio de datos                  |
| Git             | Control de versiones                  |
| GitHub          | Repositorio remoto                    |

## Arquitectura general

La aplicación sigue una estructura similar a:

```text
Cliente
   |
   | HTTP / JSON
   v
Controller
   |
   v
Service
   |
   v
Repository
   |
   v
Spring Data JPA / Hibernate
   |
   v
PostgreSQL
```

Esta separación permite mantener el proyecto organizado y separar las responsabilidades de cada parte de la aplicación.

## Requisitos

Para ejecutar el proyecto es necesario disponer de:

* Java.
* Maven.
* PostgreSQL.
* Git.
* Un IDE compatible con Java, por ejemplo Eclipse, IntelliJ IDEA o Visual Studio Code.

## Ejecución

Clonar el repositorio:

```bash
git clone https://github.com/Jesus-dfb/ejercicioEvaluativo2.git
```

Acceder al proyecto:

```bash
cd ejercicioEvaluativo2
```

Configurar la conexión a PostgreSQL en:

```text
src/main/resources/application.properties
```

Finalmente, iniciar Spring Boot:

```bash
mvn spring-boot:run
```

Una vez iniciada la aplicación, la API podrá recibir peticiones HTTP desde herramientas como Postman, un navegador o cualquier cliente capaz de comunicarse con una API REST.
