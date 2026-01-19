import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState }from "react";
import { auth } from '../../index';
import { root } from './SignIn'
import LogIn from './LogIn'

const AuthDetails = () => {
    const [authUser, setAuthUser] = useState(null)
    useEffect(() => {
        const listen = onAuthStateChanged(auth, (user) => {
            if(user) {
                setAuthUser(user)
            } else {
                setAuthUser(null)
            }
            return() => {
                listen()
            }
        })
    }, [])
 
    function signOut() {
        root.render(<LogIn />)
    }
    return(
        <div>
            {authUser ? <div>
                <p>{`Signed in as: ${authUser.email}`}</p>
                <button onClick={signOut}>Sign Out</button>
            </div> : null}
        </div>
    )
}

export default AuthDetails;