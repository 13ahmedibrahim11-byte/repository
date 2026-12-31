export interface GuardOptions {
  isAuthenticated: () => boolean | Promise<boolean>;
  redirectTo: string;
}

export interface GuardResult {
  allowed: boolean;
  redirectTo?: string;
}

export function createGuard(options: GuardOptions) {
  if (!options.redirectTo) {
    throw new Error("redirectTo is required");
  }

  return async function canActivate(targetPath: string): Promise<GuardResult> {
    if (targetPath === options.redirectTo) {
      return { allowed: true };
    }

    const allowed = await options.isAuthenticated();

    return allowed
      ? { allowed: true }
      : { allowed: false, redirectTo: options.redirectTo };
  };
}
