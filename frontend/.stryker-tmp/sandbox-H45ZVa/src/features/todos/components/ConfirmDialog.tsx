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
import { useEffect, useId, useRef } from 'react';
import { Button } from '@/shared/components/Button';
type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  isConfirming?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  isConfirming = stryMutAct_9fa48("317") ? true : (stryCov_9fa48("317"), false),
  onCancel,
  onConfirm
}: ConfirmDialogProps) {
  if (stryMutAct_9fa48("318")) {
    {}
  } else {
    stryCov_9fa48("318");
    const titleId = useId();
    const descriptionId = useId();
    const dialogRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (stryMutAct_9fa48("319")) {
        {}
      } else {
        stryCov_9fa48("319");
        if (stryMutAct_9fa48("322") ? false : stryMutAct_9fa48("321") ? true : stryMutAct_9fa48("320") ? open : (stryCov_9fa48("320", "321", "322"), !open)) {
          if (stryMutAct_9fa48("323")) {
            {}
          } else {
            stryCov_9fa48("323");
            return;
          }
        }
        stryMutAct_9fa48("324") ? dialogRef.current.focus() : (stryCov_9fa48("324"), dialogRef.current?.focus());
        const handleKeyDown = (event: KeyboardEvent) => {
          if (stryMutAct_9fa48("325")) {
            {}
          } else {
            stryCov_9fa48("325");
            if (stryMutAct_9fa48("328") ? event.key !== 'Escape' : stryMutAct_9fa48("327") ? false : stryMutAct_9fa48("326") ? true : (stryCov_9fa48("326", "327", "328"), event.key === (stryMutAct_9fa48("329") ? "" : (stryCov_9fa48("329"), 'Escape')))) {
              if (stryMutAct_9fa48("330")) {
                {}
              } else {
                stryCov_9fa48("330");
                onCancel();
              }
            }
          }
        };
        document.addEventListener(stryMutAct_9fa48("331") ? "" : (stryCov_9fa48("331"), 'keydown'), handleKeyDown);
        return stryMutAct_9fa48("332") ? () => undefined : (stryCov_9fa48("332"), () => document.removeEventListener(stryMutAct_9fa48("333") ? "" : (stryCov_9fa48("333"), 'keydown'), handleKeyDown));
      }
    }, stryMutAct_9fa48("334") ? [] : (stryCov_9fa48("334"), [open, onCancel]));
    if (stryMutAct_9fa48("337") ? false : stryMutAct_9fa48("336") ? true : stryMutAct_9fa48("335") ? open : (stryCov_9fa48("335", "336", "337"), !open)) {
      if (stryMutAct_9fa48("338")) {
        {}
      } else {
        stryCov_9fa48("338");
        return null;
      }
    }
    return <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 px-4 backdrop-blur-sm" onClick={event => {
      if (stryMutAct_9fa48("339")) {
        {}
      } else {
        stryCov_9fa48("339");
        if (stryMutAct_9fa48("342") ? event.target !== event.currentTarget : stryMutAct_9fa48("341") ? false : stryMutAct_9fa48("340") ? true : (stryCov_9fa48("340", "341", "342"), event.target === event.currentTarget)) {
          if (stryMutAct_9fa48("343")) {
            {}
          } else {
            stryCov_9fa48("343");
            onCancel();
          }
        }
      }
    }}>
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId} className="w-full max-w-md rounded-lg border bg-card p-6 text-card-foreground shadow-lg" tabIndex={stryMutAct_9fa48("344") ? +1 : (stryCov_9fa48("344"), -1)} ref={dialogRef}>
        <h2 id={titleId} className="text-lg font-semibold">
          {title}
        </h2>
        <p id={descriptionId} className="mt-2 text-sm text-muted-foreground">
          {description}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm} disabled={isConfirming}>
            {isConfirming ? stryMutAct_9fa48("345") ? `` : (stryCov_9fa48("345"), `${confirmLabel}...`) : confirmLabel}
          </Button>
        </div>
      </div>
    </div>;
  }
}