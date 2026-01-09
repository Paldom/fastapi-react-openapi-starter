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
import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
type DeleteConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  todoDescription: string;
  isPending?: boolean;
};
export function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  todoDescription,
  isPending = stryMutAct_9fa48("317") ? true : (stryCov_9fa48("317"), false)
}: DeleteConfirmDialogProps) {
  if (stryMutAct_9fa48("318")) {
    {}
  } else {
    stryCov_9fa48("318");
    const {
      t
    } = useTranslation();
    const titleId = useId();
    const descriptionId = useId();
    const cancelRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
      if (stryMutAct_9fa48("319")) {
        {}
      } else {
        stryCov_9fa48("319");
        if (stryMutAct_9fa48("321") ? false : stryMutAct_9fa48("320") ? true : (stryCov_9fa48("320", "321"), open)) {
          if (stryMutAct_9fa48("322")) {
            {}
          } else {
            stryCov_9fa48("322");
            stryMutAct_9fa48("323") ? cancelRef.current.focus() : (stryCov_9fa48("323"), cancelRef.current?.focus());
          }
        }
      }
    }, stryMutAct_9fa48("324") ? [] : (stryCov_9fa48("324"), [open]));
    if (stryMutAct_9fa48("327") ? false : stryMutAct_9fa48("326") ? true : stryMutAct_9fa48("325") ? open : (stryCov_9fa48("325", "326", "327"), !open)) {
      if (stryMutAct_9fa48("328")) {
        {}
      } else {
        stryCov_9fa48("328");
        return null;
      }
    }
    const handleClose = () => {
      if (stryMutAct_9fa48("329")) {
        {}
      } else {
        stryCov_9fa48("329");
        if (stryMutAct_9fa48("332") ? false : stryMutAct_9fa48("331") ? true : stryMutAct_9fa48("330") ? isPending : (stryCov_9fa48("330", "331", "332"), !isPending)) {
          if (stryMutAct_9fa48("333")) {
            {}
          } else {
            stryCov_9fa48("333");
            onOpenChange(stryMutAct_9fa48("334") ? true : (stryCov_9fa48("334"), false));
          }
        }
      }
    };
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      if (stryMutAct_9fa48("335")) {
        {}
      } else {
        stryCov_9fa48("335");
        if (stryMutAct_9fa48("338") ? event.key !== 'Escape' : stryMutAct_9fa48("337") ? false : stryMutAct_9fa48("336") ? true : (stryCov_9fa48("336", "337", "338"), event.key === (stryMutAct_9fa48("339") ? "" : (stryCov_9fa48("339"), 'Escape')))) {
          if (stryMutAct_9fa48("340")) {
            {}
          } else {
            stryCov_9fa48("340");
            handleClose();
          }
        }
      }
    };
    return <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onKeyDown={handleKeyDown}>
      <div className="absolute inset-0 bg-black/40" onClick={handleClose} aria-hidden />
      <Card className="relative z-10 w-full max-w-md" role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}>
        <CardHeader>
          <CardTitle id={titleId}>{t(stryMutAct_9fa48("341") ? "" : (stryCov_9fa48("341"), 'todos.deleteTitle'))}</CardTitle>
        </CardHeader>
        <CardContent>
          <p id={descriptionId} className="text-sm text-muted-foreground">
            {t(stryMutAct_9fa48("342") ? "" : (stryCov_9fa48("342"), 'todos.deleteDescription'), stryMutAct_9fa48("343") ? {} : (stryCov_9fa48("343"), {
              description: todoDescription
            }))}
          </p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button type="button" variant="outline" onClick={handleClose} ref={cancelRef} disabled={isPending}>
            {t(stryMutAct_9fa48("344") ? "" : (stryCov_9fa48("344"), 'common.cancel'))}
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm} disabled={isPending}>
            {isPending ? t(stryMutAct_9fa48("345") ? "" : (stryCov_9fa48("345"), 'todos.deleting')) : t(stryMutAct_9fa48("346") ? "" : (stryCov_9fa48("346"), 'todos.delete'))}
          </Button>
        </CardFooter>
      </Card>
    </div>;
  }
}