// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { Input } from '@/shared/components/Input';
import { Button } from '@/shared/components/Button';
import { useAuthTokenMutation } from '../hooks/use-users';
interface LoginFormProps {
  token: string;
  onLogin: (token: string) => void;
  onLogout: () => void;
}
export function LoginForm({
  token,
  onLogin,
  onLogout
}: LoginFormProps) {
  if (stryMutAct_9fa48("563")) {
    {}
  } else {
    stryCov_9fa48("563");
    const {
      t
    } = useTranslation();
    const [email, setEmail] = useState(stryMutAct_9fa48("564") ? "Stryker was here!" : (stryCov_9fa48("564"), ''));
    const [password, setPassword] = useState(stryMutAct_9fa48("565") ? "Stryker was here!" : (stryCov_9fa48("565"), ''));
    const [error, setError] = useState<string | null>(null);
    const authTokenMutation = useAuthTokenMutation();
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("566")) {
        {}
      } else {
        stryCov_9fa48("566");
        event.preventDefault();
        setError(null);
        if (stryMutAct_9fa48("569") ? !email && !password : stryMutAct_9fa48("568") ? false : stryMutAct_9fa48("567") ? true : (stryCov_9fa48("567", "568", "569"), (stryMutAct_9fa48("570") ? email : (stryCov_9fa48("570"), !email)) || (stryMutAct_9fa48("571") ? password : (stryCov_9fa48("571"), !password)))) {
          if (stryMutAct_9fa48("572")) {
            {}
          } else {
            stryCov_9fa48("572");
            setError(t(stryMutAct_9fa48("573") ? "" : (stryCov_9fa48("573"), 'users.validation.login')));
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("574")) {
            {}
          } else {
            stryCov_9fa48("574");
            const tokenResponse = await authTokenMutation.mutateAsync(stryMutAct_9fa48("575") ? {} : (stryCov_9fa48("575"), {
              username: email,
              password
            }));
            if (stryMutAct_9fa48("578") ? typeof window === 'undefined' : stryMutAct_9fa48("577") ? false : stryMutAct_9fa48("576") ? true : (stryCov_9fa48("576", "577", "578"), typeof window !== (stryMutAct_9fa48("579") ? "" : (stryCov_9fa48("579"), 'undefined')))) {
              if (stryMutAct_9fa48("580")) {
                {}
              } else {
                stryCov_9fa48("580");
                localStorage.setItem(stryMutAct_9fa48("581") ? "" : (stryCov_9fa48("581"), 'authToken'), tokenResponse.access_token);
              }
            }
            onLogin(tokenResponse.access_token);
            setPassword(stryMutAct_9fa48("582") ? "Stryker was here!" : (stryCov_9fa48("582"), ''));
          }
        } catch (err) {
          if (stryMutAct_9fa48("583")) {
            {}
          } else {
            stryCov_9fa48("583");
            console.error(stryMutAct_9fa48("584") ? "" : (stryCov_9fa48("584"), 'Failed to login'), err);
            setError(t(stryMutAct_9fa48("585") ? "" : (stryCov_9fa48("585"), 'users.loginError')));
          }
        }
      }
    };
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("586") ? "" : (stryCov_9fa48("586"), 'users.loginTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("587") ? "" : (stryCov_9fa48("587"), 'users.email'))}
            </label>
            <Input id="login-email" type="email" value={email} onChange={stryMutAct_9fa48("588") ? () => undefined : (stryCov_9fa48("588"), event => setEmail(event.target.value))} autoComplete="username" required />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("589") ? "" : (stryCov_9fa48("589"), 'users.password'))}
            </label>
            <Input id="login-password" type="password" value={password} onChange={stryMutAct_9fa48("590") ? () => undefined : (stryCov_9fa48("590"), event => setPassword(event.target.value))} autoComplete="current-password" required />
          </div>

          {stryMutAct_9fa48("593") ? error || <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div> : stryMutAct_9fa48("592") ? false : stryMutAct_9fa48("591") ? true : (stryCov_9fa48("591", "592", "593"), error && <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>)}

          <div className="flex flex-col gap-2">
            <Button type="submit" disabled={authTokenMutation.isPending}>
              {authTokenMutation.isPending ? t(stryMutAct_9fa48("594") ? "" : (stryCov_9fa48("594"), 'users.signingIn')) : t(stryMutAct_9fa48("595") ? "" : (stryCov_9fa48("595"), 'users.signIn'))}
            </Button>
            {stryMutAct_9fa48("598") ? token || <Button type="button" variant="outline" onClick={onLogout}>
                {t('users.signOut')}
              </Button> : stryMutAct_9fa48("597") ? false : stryMutAct_9fa48("596") ? true : (stryCov_9fa48("596", "597", "598"), token && <Button type="button" variant="outline" onClick={onLogout}>
                {t(stryMutAct_9fa48("599") ? "" : (stryCov_9fa48("599"), 'users.signOut'))}
              </Button>)}
          </div>
        </form>
      </CardContent>
    </Card>;
  }
}