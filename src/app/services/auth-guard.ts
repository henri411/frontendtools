import { inject } from '@angular/core';
import { AuthenticationService } from './authentication-service';
import { CanActivateFn, Router } from '@angular/router';
import { map, take, tap } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthenticationService);
    const router = inject(Router);

    return authService.checkloggedIn().pipe(
        take(1),
        map(authState => Boolean(authState)),
        tap(auth => !auth ? router.navigate(['login']) : true)
    );
};

