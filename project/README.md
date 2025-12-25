# BookStore Full-Stack Application

A complete full-stack bookstore application with JWT authentication, featuring a Spring Boot backend and React Vite frontend (JavaScript only).

## Project Structure

```
project/
├── backend/                          # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/Bookstore/Ecomerce/project/
│   │       ├── Controller/           # REST API endpoints
│   │       │   ├── AuthController.java
│   │       │   ├── BookController.java
│   │       │   ├── CartController.java
│   │       │   ├── CategoryController.java
│   │       │   └── UserController.java
│   │       ├── Entity/               # JPA entities
│   │       │   ├── Book.java
│   │       │   ├── Cart.java
│   │       │   ├── Category.java
│   │       │   └── User.java
│   │       ├── Sevice/               # Business logic services
│   │       │   ├── BookService.java
│   │       │   ├── CartService.java
│   │       │   ├── CategoryService.java
│   │       │   └── UserService.java
│   │       ├── Repository/           # JPA repositories
│   │       │   ├── BookRepository.java
│   │       │   ├── CartRepository.java
│   │       │   ├── CategoryRepository.java
│   │       │   └── UserRepository.java
│   │       ├── Security/             # Security configuration
│   │       │   ├── CustomUserDetailsService.java
│   │       │   ├── JwtAuthenticationFilter.java
│   │       │   └── SecurityConfig.java
│   │       ├── DTO/                  # Data transfer objects
│   │       │   ├── AuthResponse.java
│   │       │   ├── LoginRequest.java
│   │       │   └── RegisterRequest.java
│   │       ├── Util/                 # Utility classes
│   │       │   └── JwtUtil.java
│   │       └── EcomerceProjectApplication.java
│   ├── pom.xml                       # Maven dependencies (includes JWT)
│   └── src/main/resources/application.properties
│
└── frontend/                         # React Vite frontend (JavaScript)
    ├── src/
    │   ├── components/               # Reusable components
    │   │   ├── BookCard.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Loader.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── SearchBar.jsx
    │   ├── pages/                    # Page components
    │   │   ├── BookDetailsPage.jsx
    │   │   ├── BooksPage.jsx
    │   │   ├── CartPage.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── LoginPage.jsx
    │   │   └── RegisterPage.jsx
    │   ├── services/                 # API services
    │   │   └── api.js                # Axios configuration with JWT interceptor
    │   ├── context/                  # React context
    │   │   └── CartContext.jsx
    │   ├── layouts/                  # Layout components
    │   │   └── MainLayout.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css                 # Tailwind CSS styles
    ├── index.html
    ├── package.json                  # NPM dependencies
    └── vite.config.js
```

## Backend Setup

### Requirements
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### Configuration
Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bookstoredb?serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=1508
spring.jpa.hibernate.ddl-auto=update
jwt.secret=your-very-secure-secret-key-that-is-at-least-256-bits-long
jwt.expiration=86400000
```

### Running Backend
```bash
cd backend
mvn spring-boot:run
```

The backend runs on `http://localhost:8080`

## Frontend Setup

### Requirements
- Node.js 16+
- npm 8+

### Installation
```bash
cd frontend
npm install
```

### Running Frontend (Development)
```bash
npm run dev
```

The frontend runs on `http://localhost:5173`

### Building Frontend (Production)
```bash
npm run build
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)

### Books (Public)
- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book by ID

### Books (Protected - Admin)
- `POST /api/books` - Create new book
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book

### Categories (Public)
- `GET /api/category` - Get all categories
- `GET /api/category/{id}` - Get category by ID

### Categories (Protected - Admin)
- `POST /api/category` - Create category
- `DELETE /api/category/{id}` - Delete category

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add to cart
- `DELETE /api/cart/{id}` - Remove from cart

## Authentication Flow

1. **Register**: User creates account with username, email, and password
2. **Login**: User logs in with username and password
3. **Token Generation**: Backend generates JWT token valid for 24 hours
4. **Token Storage**: Frontend stores JWT in localStorage
5. **Token Usage**: Axios interceptor automatically attaches JWT to all protected requests
6. **Token Validation**: Backend validates JWT before processing protected requests
7. **Token Expiration**: On 401 response, frontend clears token and redirects to login

## JWT Token Structure

The JWT token includes:
- **Header**: Algorithm (HS512)
- **Payload**: Username and expiration time
- **Signature**: Encrypted with secret key

## Frontend Features

### Components
- **Navbar**: Navigation with login/logout, cart indicator
- **BookCard**: Display individual book with add to cart button
- **SearchBar**: Search functionality for books
- **ProtectedRoute**: Guards cart page from unauthorized access
- **Loader**: Loading indicator for async operations
- **Footer**: Footer with links and information

### Pages
- **HomePage**: Featured books and promotional content
- **BooksPage**: Browse all books with search capability
- **BookDetailsPage**: Full book details with add to cart
- **CartPage**: View and manage cart items (protected)
- **LoginPage**: User login form
- **RegisterPage**: User registration form

### Context
- **CartContext**: Global cart state management with local state

### Services
- **api.js**: Centralized API client with:
  - Axios instance with JWT interceptor
  - Automatic JWT attachment to requests
  - Automatic redirect to login on 401 errors
  - Organized API calls by resource

## Security Features

### Backend
- JWT-based authentication with Spring Security
- Password hashing with BCrypt
- CORS configuration for React frontend
- Protected API endpoints requiring JWT
- Row-based authorization (admin vs user operations)

### Frontend
- JWT stored in localStorage (consider moving to httpOnly cookies in production)
- Protected routes preventing unauthorized access
- Automatic token refresh on logout
- Secure API calls with JWT header

## Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE bookstoredb;
```

2. Tables are automatically created by Hibernate (ddl-auto=update)

3. Sample data can be inserted via API:
```bash
# Create category
curl -X POST http://localhost:8080/api/category \
  -H "Content-Type: application/json" \
  -d '{"name":"Fiction"}'

# Create book
curl -X POST http://localhost:8080/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title":"Sample Book",
    "price":19.99,
    "category":{"id":1}
  }'
```

## Development Notes

### Backend
- Services handle business logic
- Controllers validate and process requests
- Repositories handle database operations
- JPA annotations define entity relationships
- Custom UserDetailsService for Spring Security

### Frontend
- Pure JavaScript (no TypeScript)
- Functional components with React hooks
- Context API for cart state
- Axios for HTTP requests
- Tailwind CSS for styling
- React Router for navigation

## Production Deployment

### Backend
1. Build JAR: `mvn clean package`
2. Deploy to server with Java 17+
3. Set environment variables for database
4. Update JWT secret to production value

### Frontend
1. Build: `npm run build`
2. Serve dist folder with static hosting
3. Update API_BASE_URL for production
4. Configure CORS for production domain

## Troubleshooting

### 401 Unauthorized
- Token expired: Re-login
- Invalid token: Clear localStorage and re-login
- Missing Authorization header: Check Axios interceptor

### CORS Errors
- Backend CORS is configured for localhost:5173
- Update SecurityConfig.java for production domains

### Books not loading
- Check MySQL connection
- Verify JWT token is valid
- Check browser console for errors

## Future Enhancements

- Payment integration (Stripe)
- Order management
- User profiles
- Book reviews and ratings
- Wishlist functionality
- Email notifications
- Admin dashboard
- Search optimization
- Image upload for books
