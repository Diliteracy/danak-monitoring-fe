import '../../assets/vendor/bootstrap/css/bootstrap.min.css'
import '../../assets/fonts/font-awesome-4.7.0/css/font-awesome.min.css'
import './Login.css'
import {Helmet} from 'react-helmet'
import Tilt from 'react-tilt'
import {useNavigate,useLocation} from 'react-router-dom';
import { useId, useState } from 'react';
import AuthenticationService from "../../lib/AuthenticationService";
import queryString from 'query-string';

export default function Login(props) {

    const navigate = useNavigate();
    const id = useId();
    const [email, setEmail] = useState(props?.value ?? '');
    const [password, setPassword] = useState(props?.value ?? '');
    const location = useLocation();
    function handleClick() {
        AuthenticationService.registerSuccessfulLogin(email,password)

        const { redirectTo } = queryString.parse(location.search);
        navigate(redirectTo == null ? "/desktop" : redirectTo);
    }
    return (
        <>
            <Helmet>
                <meta charSet="utf-8"/>
                <title>داناک | ورود و عضویت</title>
            </Helmet>

            {
                <div className="limiter">
                    <div className="container-login100">
                        <div className="wrap-login100">
                            <Tilt className="Tilt" options={{scale: 1.1}} style={{height: '100%', width: 250}}>

                                <div className="login100-pic">
                                    <img src={require('../../assets/logo-savad.png')}
                                         alt={"Logo"}/>
                                </div>
                            </Tilt>
                            <div className="login100-form validate-form">
                                <span className="login100-form-title">وارد شوید</span>
                                <div className="wrap-input100 validate-input" data-validate="ایمیل خود را وارد کنید ">
                                    <input id={id} value={email} onInput={e => setEmail(e.target.value)} className="input100" type="text" name="email" placeholder="ایمیل"/>
                                    <span className="focus-input100"/>
                                    <span className="symbol-input100">
                                        <i className="fa fa-envelope" aria-hidden="true"/>
                                    </span>
                                </div>
                                <div className="wrap-input100 validate-input" data-validate="رمز عبور خود را وارد کنید">
                                    <input  id={id} value={password} onInput={e => setPassword(e.target.value)} className="input100" type="password" name="pass" placeholder="رمز عبور"/>
                                    <span className="focus-input100"/>
                                    <span className="symbol-input100">
                                        <i className="fa fa-lock" aria-hidden="true"/>
                                    </span>
                                </div>
                                <div className="container-login100-form-btn">
                                    <button onClick={handleClick}
                                            className="login100-form-btn">
                                        ورود
                                    </button>
                                    <a className="txt2" href="#">
                                        فراموشی رمز عبور
                                    </a>
                                    <div className="p-t-12"/>
                                    <br/>
                                    <br/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    );
}
