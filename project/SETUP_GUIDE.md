# Complete Setup Guide - BookStore Full-Stack Application

This guide will walk you through setting up and running both the backend and frontend applications.

## System Requirements

### Minimum Requirements
- Java JDK 17 or higher
- MySQL 8.0 or higher
- Node.js 16.x or higher
- npm 8.x or higher

### Verify Installation
```bash
# Check Java version
java -version

# Check Maven version
mvn -version

# Check Node version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version
```

## Database Setup

### Step 1: Create MySQL Database

Open MySQL command line or MySQL Workbench and execute:

```sql
CREATE DATABASE bookstoredb;
```

### Step 2: Verify Connection

Test the connection with:
```sql
SHOW DATABASES;
```

You should see `bookstoredb` in the list.

## Backend Setup & Execution

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Verify application.properties

Check `src/main/resources/application.properties` and update if needed:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bookstoredb?serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=1508
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=your-very-secure-secret-key-that-is-at-least-256-bits-long-for-HS256-algorithm-please-change-this-in-production
jwt.expiration=86400000
```

**Important Settings:**
- `spring.datasource.username` - Your MySQL username (default: root)
- `spring.datasource.password` - Your MySQL password
- `jwt.secret` - Change this to a strong random string in production
- `jwt.expiration` - Token expiration time in milliseconds (86400000 = 24 hours)

### Step 3: Build Backend
```bash
mvn clean package
```

This will:
- Download all dependencies
- Compile Java code
- Run tests
- Create a JAR file

### Step 4: Run Backend
```bash
mvn spring-boot:run
```

Or run the JAR directly:
```bash
java -jar target/Ecomerce-project-0.0.1-SNAPSHOT.jar
```

### Expected Output
```
Started EcomerceProjectApplication in X.XXX seconds
```

The backend is now running on `http://localhost:8080`

### Step 5: Verify Backend is Working

Test the health endpoint:
```bash
curl http://localhost:8080/api/books
```

Should return `[]` (empty array) or list of books if any exist.

## Frontend Setup & Execution

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will:
- Download all npm packages
- Create node_modules directory
- Install React, Vite, Axios, etc.

### Step 3: Verify API Configuration

Check `src/services/api.js` and ensure the API base URL is correct:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

### Step 4: Run Frontend in Development Mode
```bash
npm run dev
```

### Expected Output
```
  VITE v5.4.2  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 5: Open in Browser

Visit `http://localhost:5173/` in your web browser

## Testing the Application

### Test User Registration

1. Click "Sign up" on the login page
2. Fill in the form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Create Account"
4. Should redirect to home page

### Test User Login

1. Click "Logout" then "Login"
2. Fill in the form:
   - Username: `testuser`
   - Password: `password123`
3. Click "Sign In"
4. Should redirect to home page with username displayed

### Test Book Browsing

1. Click "Books" in navigation
2. Should load and display all books
3. Can search books by title

### Test Shopping Cart

1. Click on a book
2. Click "Add to Cart"
3. Cart count in navbar should increase
4. Click "Cart" to view cart
5. Can modify quantities and remove items

### Test Protected Routes

1. Logout
2. Try accessing `/cart` directly
3. Should redirect to login page

## Common Issues & Solutions

### Issue: "Connection refused" for MySQL

**Solution:**
1. Verify MySQL is running: `mysql -u root -p`
2. Check connection settings in `application.properties`
3. Ensure `bookstoredb` database exists: `SHOW DATABASES;`

### Issue: Port 8080 already in use

**Solution:**
1. Find process using port 8080: `lsof -i :8080`
2. Kill the process: `kill -9 <PID>`
3. Or change port in `application.properties`: `server.port=8081`

### Issue: Port 5173 already in use

**Solution:**
1. Run frontend on different port: `npm run dev -- --port 3000`
2. Update API configuration if needed

### Issue: CORS errors in frontend

**Solution:**
1. Ensure backend is running on `http://localhost:8080`
2. Check that CORS is configured in SecurityConfig.java
3. Clear browser cache

### Issue: 401 Unauthorized errors

**Solution:**
1. Check JWT token is stored in localStorage
2. Verify token hasn't expired
3. Re-login to get new token
4. Check browser console for error messages

### Issue: Books not loading

**Solution:**
1. Verify backend is running
2. Check MySQL database connection
3. Ensure `bookstoredb` has data
4. Check browser console for errors

## Running Both Applications Together

### Terminal 1 - Backend
```bash
cd backend
mvn spring-boot:run
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Browser
Open `http://localhost:5173/`

## Building for Production

### Backend Production Build
```bash
cd backend
mvn clean package -DskipTests
# JAR will be in target/Ecomerce-project-0.0.1-SNAPSHOT.jar
```

### Frontend Production Build
```bash
cd frontend
npm run build
# Built files will be in dist/
```

## Environment Variables for Production

### Backend (application-prod.properties)
```properties
spring.datasource.url=jdbc:mysql://[PROD_HOST]:3306/bookstoredb
spring.datasource.username=[PROD_USER]
spring.datasource.password=[PROD_PASSWORD]
jwt.secret=[LONG_RANDOM_SECURE_STRING]
jwt.expiration=86400000
```

### Frontend (.env.production)
```
VITE_API_URL=https://api.yourdomain.com
```

## Useful Commands

### Backend Commands
```bash
# Build only (no run)
mvn clean compile

# Run with specific profile
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=prod"

# Create JAR
mvn clean package

# Run tests
mvn test
```

### Frontend Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Check for outdated packages
npm outdated

# Update packages
npm update
```

## Next Steps

1. **Create Sample Data**: Use the API or admin panel to create categories and books
2. **Customize Styling**: Modify Tailwind CSS classes in components
3. **Add More Features**: Implement orders, payments, admin dashboard
4. **Deploy**: Follow production deployment guide
5. **Monitor**: Set up logging and monitoring

## Support & Troubleshooting

For more detailed information, refer to:
- [README.md](README.md) - Project overview
- Backend logs: Check console output
- Frontend logs: Browser Developer Console (F12)
- MySQL logs: Check MySQL server logs

## Security Notes for Production

⚠️ **Important Security Considerations:**

1. **Change JWT Secret**: Update `jwt.secret` in production
2. **Use HTTPS**: Enable SSL/TLS for all API calls
3. **CORS Configuration**: Restrict to your domain only
4. **Environment Variables**: Don't commit secrets to Git
5. **Database Password**: Use strong password
6. **Token Storage**: Consider using httpOnly cookies instead of localStorage
7. **Password Security**: Ensure passwords meet minimum requirements

## Verification Checklist

- [ ] MySQL database created
- [ ] Backend runs without errors
- [ ] Frontend installs dependencies
- [ ] Frontend dev server starts
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can browse books
- [ ] Can add books to cart
- [ ] Cart is protected (requires login)
- [ ] Can logout successfully
