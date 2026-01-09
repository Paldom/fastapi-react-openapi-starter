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
import { Component, type ErrorInfo, type ReactNode } from 'react';
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = stryMutAct_9fa48("743") ? {} : (stryCov_9fa48("743"), {
      hasError: stryMutAct_9fa48("744") ? true : (stryCov_9fa48("744"), false),
      error: null
    });
  }
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    if (stryMutAct_9fa48("745")) {
      {}
    } else {
      stryCov_9fa48("745");
      return stryMutAct_9fa48("746") ? {} : (stryCov_9fa48("746"), {
        hasError: stryMutAct_9fa48("747") ? false : (stryCov_9fa48("747"), true),
        error
      });
    }
  }
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (stryMutAct_9fa48("748")) {
      {}
    } else {
      stryCov_9fa48("748");
      console.error(stryMutAct_9fa48("749") ? "" : (stryCov_9fa48("749"), 'ErrorBoundary caught an error:'), error, errorInfo);
    }
  }
  handleReset = (): void => {
    if (stryMutAct_9fa48("750")) {
      {}
    } else {
      stryCov_9fa48("750");
      this.setState(stryMutAct_9fa48("751") ? {} : (stryCov_9fa48("751"), {
        hasError: stryMutAct_9fa48("752") ? true : (stryCov_9fa48("752"), false),
        error: null
      }));
    }
  };
  render(): ReactNode {
    if (stryMutAct_9fa48("753")) {
      {}
    } else {
      stryCov_9fa48("753");
      if (stryMutAct_9fa48("755") ? false : stryMutAct_9fa48("754") ? true : (stryCov_9fa48("754", "755"), this.state.hasError)) {
        if (stryMutAct_9fa48("756")) {
          {}
        } else {
          stryCov_9fa48("756");
          if (stryMutAct_9fa48("758") ? false : stryMutAct_9fa48("757") ? true : (stryCov_9fa48("757", "758"), this.props.fallback)) {
            if (stryMutAct_9fa48("759")) {
              {}
            } else {
              stryCov_9fa48("759");
              return this.props.fallback;
            }
          }
          return <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
          <div className="max-w-md space-y-4 text-center">
            <h1 className="text-2xl font-bold text-destructive">Something went wrong</h1>
            <p className="text-muted-foreground">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            {stryMutAct_9fa48("762") ? this.state.error || <details className="rounded-md border p-4 text-left text-sm">
                <summary className="cursor-pointer font-medium">Error details</summary>
                <pre className="mt-2 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
                  {this.state.error.message}
                </pre>
              </details> : stryMutAct_9fa48("761") ? false : stryMutAct_9fa48("760") ? true : (stryCov_9fa48("760", "761", "762"), this.state.error && <details className="rounded-md border p-4 text-left text-sm">
                <summary className="cursor-pointer font-medium">Error details</summary>
                <pre className="mt-2 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
                  {this.state.error.message}
                </pre>
              </details>)}
            <div className="flex justify-center gap-2">
              <button onClick={this.handleReset} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Try again
              </button>
              <button onClick={stryMutAct_9fa48("763") ? () => undefined : (stryCov_9fa48("763"), () => window.location.reload())} className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
                Refresh page
              </button>
            </div>
          </div>
        </div>;
        }
      }
      return this.props.children;
    }
  }
}