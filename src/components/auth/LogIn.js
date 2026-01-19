import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../index';
import { useState } from 'react';
import SignIn from './SignIn';
import { root } from './SignIn'
import AuthDetails from './authDetails';

const LogIn = () => {
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [err, setErr] = useState("")
    const [req, setReq] = useState(0)
    function LogIn(e) {
        e.preventDefault()

        if(req >= 5) {
            setErr("Too many requests try later")
            return
        }

        signInWithEmailAndPassword(auth, email, pass)
        .then((user) => {
            console.log(user)
            setEmail("");
            setPass("");
            setErr("");
            root.render(<AuthDetails />)
        }).catch((err) => {
            console.log(err)
            setErr("Sorry can't find your account. Try again")
            setReq(req + 1)
        })
    }

    function Sign() {
        root.render(<SignIn />)
    }
    return(
        <form>
            <h2>Log In</h2>
            <input placeholder='Your Email: ' onChange={(e) => {
                setEmail(e.target.value)
            }} type='email'/>
            <input placeholder='Password: ' onChange={(e) => {
                setPass(e.target.value)
            }} type='password' minLength={6} maxLength={15}/>
            <button onClick={LogIn}>Apply</button>
            <button type='button' onClick={Sign}>Sign In</button>
            {err ? <p>{err}</p> : ""}
        </form>
    )
}

export default LogIn;