class AuthenticationService {
    registerSuccessfulLogin(token) {
        sessionStorage.setItem('TOKEN', token)
    }

    isUserLoggedIn() {
        let user = sessionStorage.getItem('TOKEN');
        return user != null;
    }

}

export default new AuthenticationService()