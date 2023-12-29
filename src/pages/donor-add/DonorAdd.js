import './DonorAdd.css';
import * as React from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Input from '@mui/material/Input';
import Button from '@mui/material/Button';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import {useState} from "react";
import axios from 'axios';
import Snackbar from "@mui/material/Snackbar";
import {useNavigate} from "react-router-dom";
import Alert from '@mui/material/Alert';

export default function DonorAdd(props) {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
    const [name, setName] = useState(props?.value ?? '');
    const [isValidName, setIsValidName] = useState(true);
    const [familyName, setFamilyName] = useState(props?.value ?? '');
    const [isValidFamilyName, setIsValidFamilyName] = useState(true);

    const [password, setPassword] = useState(props?.value ?? '');
    const [confirmPassword, setConfirmPassword] = useState(props?.value ?? '');
    const [email, setEmail] = useState(props?.value ?? '');
    const [isValidEmail, setIsValidEmail] = useState(true);
    const [isValidPassword, setIsValidPassword] = useState(true);
    const [city, setCity] = useState(props?.value ?? '');
    const [isValidCity, setIsValidCity] = useState(true);
    const [keyword, setKeyword] = useState(props?.value ?? '');
    const [isValidKeyword, setIsValidKeyword] = useState(true);
    const [country, setCountry] = useState(props?.value ?? '');
    const [isValidCountry, setIsValidCountry] = useState(true);
    const [state, setState] = useState({
        open: false,
        alertMessage: 'مشکلی در ثبت پیش آمد!'
    });
    const {open, alertMessage} = state;
    const handleClose = () => {
        setState({...state, open: false});
    };
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };
    const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);
    const handleMouseDownConfirmPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    function handleClick() {
        var proceed = true;
        if (name == "") {
            setIsValidName(false);
            proceed = false;
        } else setIsValidName(true)
        if (familyName == "") {
            setIsValidFamilyName(false)
            proceed = false;
        } else setIsValidFamilyName(true)
        if (password == "" || confirmPassword == "" || password != confirmPassword) {
            setIsValidPassword(false)
            proceed = false;
        } else setIsValidPassword(true)
        if (keyword == "") {
            setIsValidKeyword(false);
            proceed = false;
        } else setIsValidKeyword(true)
        if (country == "") {
            setIsValidCountry(false)
            proceed = false;
        } else setIsValidCountry(true)
        if (city == "") {
            setIsValidCity(false);
            proceed = false;
        } else setIsValidCity(true)
        // Regular expression for basic email validation
        const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

        if (email.match(emailPattern)) {
            // Email is valid
            setIsValidEmail(true);
            // Perform your submit logic here
        } else {
            // Email is invalid
            setIsValidEmail(false);
            proceed = false;
        }
        if (!proceed) return;
        // Replace with your actual data
        const requestData = {
            name: name,
            city: city,
            country: country,
            user: {
                login: email,
                email: email,
                password: password,
                firstName: name,
                lastName: familyName,
            },
        };
        const url = `${process.env.REACT_APP_API_URL}/api/donors/register`;

        const headers = {
            'accept': '*/*',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${sessionStorage.getItem('TOKEN')}`,
        };
        axios.post(url, requestData, {headers})
            .then(response => {
                navigate("/panel");
            })
            .catch(error => {
                setState({
                    open: true,
                    alertMessage: getAlertMessage(error.response.status)
                });
            });
    }

    function getAlertMessage(status) {
        if (status === 500)
            return "مشکلی از سمت سرور پیش آمده!";
        else if (status === 502)
            return "ارتباط با سرور برقرار نشد!";
        else if (status === 400)
            return "چنین ایمیلی قبلا ثبت شده!";
        return "مشکلی در ثبت پیش آمد!";
    }

    return (<>
        <div className="material-box material-box-green">
            <h1>ثبت مدیر جدید</h1>
        </div>
        <Box sx={{width: '999999px', maxWidth: '100%',}}>
            <FormControl sx={{width: '9999999px', maxWidth: '20%', margin: 1}} error={!isValidName}>
                <InputLabel htmlFor="my-input">نام</InputLabel>
                <Input id="my-input" onInput={e => setName(e.target.value)} aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">نام مدیر مرکز</FormHelperText>
            </FormControl>
            <FormControl sx={{width: '9999999px', maxWidth: '20%', margin: 1}} error={!isValidFamilyName}>
                <InputLabel htmlFor="my-input">نام خانوادگی</InputLabel>
                <Input id="my-input" onInput={e => setFamilyName(e.target.value)} aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">نام خانوادگی مدیر مرکز</FormHelperText>
            </FormControl>
            <br/>
            <FormControl sx={{m: 1, width: '20%'}} variant="standard" error={!isValidPassword}>
                <InputLabel htmlFor="standard-adornment-password">رمز عبور</InputLabel>
                <Input
                    id="standard-adornment-password"
                    type={showPassword ? 'text' : 'password'}
                    onInput={e => setPassword(e.target.value)}
                    startAdornment={
                        <InputAdornment position="start">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                            >
                                {showPassword ? <VisibilityOff/> : <Visibility/>}
                            </IconButton>
                        </InputAdornment>
                    }
                />
            </FormControl>
            <FormControl sx={{m: 1, width: '20%'}} variant="standard" error={!isValidPassword}>
                <InputLabel htmlFor="standard-adornment-password">تکرار رمز عبور</InputLabel>
                <Input
                    id="standard-adornment-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    onInput={e => setConfirmPassword(e.target.value)}
                    startAdornment={
                        <InputAdornment position="start">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowConfirmPassword}
                                onMouseDown={handleMouseDownConfirmPassword}
                            >
                                {showConfirmPassword ? <VisibilityOff/> : <Visibility/>}
                            </IconButton>
                        </InputAdornment>
                    }
                />
            </FormControl>
            <br/>

            <FormControl sx={{width: '9999999px', maxWidth: '42%'}} error={!isValidEmail}>
                <InputLabel htmlFor="my-input">آدرس ایمیل</InputLabel>
                <Input id="my-input" value={email} onInput={e => setEmail(e.target.value)}
                       aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">این آدرس به عنوان نام کاربری استفاده میشود</FormHelperText>
            </FormControl>
            <br/>

            <FormControl sx={{width: '9999999px', maxWidth: '42%'}} error={!isValidKeyword}>
                <InputLabel htmlFor="my-input">کلمه کلیدی</InputLabel>
                <Input id="my-input" onInput={e => setKeyword(e.target.value)}
                       aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">از این کلمه برای جست و جو استفاده میشود</FormHelperText>
            </FormControl>
            <br/>

            <FormControl sx={{width: '9999999px', maxWidth: '20%', margin: 1}} error={!isValidCountry}>
                <InputLabel htmlFor="my-input">کشور</InputLabel>
                <Input id="my-input" onInput={e => setCountry(e.target.value)}
                       aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">کشور مدیر مرکز</FormHelperText>
            </FormControl>

            <FormControl sx={{width: '9999999px', maxWidth: '20%', margin: 1}} error={!isValidCity}>
                <InputLabel htmlFor="my-input">شهر</InputLabel>
                <Input id="my-input" onInput={e => setCity(e.target.value)}
                       aria-describedby="my-helper-text"/>
                <FormHelperText id="my-helper-text">شهر مدیر مرکز</FormHelperText>
            </FormControl>
            <br/>
            <br/>
            <Button onClick={handleClick} variant="contained">
                ثبت مدیر مرکز
            </Button>
        </Box>
        <Snackbar
            anchorOrigin={{vertical: 'bottom', horizontal: 'left'}}
            open={open}
            onClose={handleClose}
            key={'bottom' + 'left'}
        >
            <Alert onClose={handleClose} severity="error" sx={{width: '100%'}}>
                {alertMessage}
            </Alert>
        </Snackbar>
    </>)
}