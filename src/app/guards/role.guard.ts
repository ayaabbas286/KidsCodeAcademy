import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../core/services/auth";
import { Role } from "../models/user";

export const roleGuard = (allowed: Role): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    return auth.role === allowed ? true : router.parseUrl('/login');
  };
};
