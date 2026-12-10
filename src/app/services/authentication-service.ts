import { inject, Service } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { BehaviorSubject, of } from 'rxjs';

@Service()
export class AuthenticationService {

    private auth = inject(Auth);
    private router = inject(Router);
    private userEmail: BehaviorSubject<string> = new BehaviorSubject<string>('');

    login(email: string, password: string): any {

        console.log("AuthenticationService: login called with email:", email);
        console.log("AuthenticationService: login called with password:", password);

        return signInWithEmailAndPassword(this.auth, email, password)
            .then((userCredential) => {
                // Signed in:
                const user = userCredential.user;
                this.userEmail.next(user?.email as string);
                this.router.navigate(['admin']);
            })
            .catch((error) => {
                console.error("AuthenticationService: login error:", error);
            });
    }
    logout() : void {
        signOut(this.auth).then(() => {
            this.userEmail.next('');
            this.router.navigate(['calculator']);
        }).catch((error) => {
            console.error("AuthenticationService: logout error:", error);
        });
    }
    getLoggedInUser() {
        return of(this.auth.currentUser);
    }
    checkloggedIn() {
        return this.userEmail.asObservable();
    }
}
