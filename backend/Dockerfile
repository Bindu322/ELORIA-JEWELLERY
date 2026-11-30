FROM eclipse-temurin:21-jdk

WORKDIR /app

COPY . .

RUN chmod +x mvnw

RUN ./mvnw clean package -DskipTests

EXPOSE https://eloria-jewellery.onrender.com

CMD ["sh", "-c", "java -jar target/*.jar"]