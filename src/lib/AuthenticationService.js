class AuthenticationService {
    registerSuccessfulLogin(email, password) {
        sessionStorage.setItem('USER', email)
    }

    isUserLoggedIn() {
        let user = sessionStorage.getItem('USER');
        return user != null;
    }

}

export default new AuthenticationService()