import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../index'
import { useState } from 'react';
import LogIn from './LogIn'
import ReactDOM from 'react-dom/client';
import AuthDetails from './authDetails';

const SignIn = () => {
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [confirmPass, setConfirmPass] = useState("")
    const [err, setErr] = useState("")
    function register(e) {
        e.preventDefault()

        if(pass !== confirmPass) {
            alert("Passwords didn't match!");
            setErr("Passwords didn't match!");
            return
        }

        createUserWithEmailAndPassword(auth, email, pass)
        .then((user) => {
            console.log(user)
            setEmail("");
            setPass("");
            setConfirmPass("")
            setErr("")
            root.render(<AuthDetails />)
        }).catch((err) => {
            console.log(err)
        })
    }

    function Log() {
        root.render(<LogIn />)
    }
    return(
        <form>
            <h2>Create an account</h2>
            <input placeholder='Your Email: ' onChange={(e) => {
                setEmail(e.target.value)
            }} type='email'/>
            <input placeholder='Your Password: ' onChange={(e) => {
                setPass(e.target.value)
            }} type='password' minLength={6} maxLength={15}/>
            <input placeholder='Confirm Password: ' onChange={(e) => {
                setConfirmPass(e.target.value)
            }} type='password' minLength={6}  maxLength={15}/>
            <button onClick={register}>Apply</button>
            <button type='button' onClick={Log}>Log In</button>
            {err ? <p>{err}</p> : ""}
        </form>
    )
}

export default SignIn

export const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<SignIn />)