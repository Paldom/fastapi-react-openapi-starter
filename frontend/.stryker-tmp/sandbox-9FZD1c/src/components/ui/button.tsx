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
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva(stryMutAct_9fa48("244") ? "" : (stryCov_9fa48("244"), "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"), stryMutAct_9fa48("245") ? {} : (stryCov_9fa48("245"), {
  variants: stryMutAct_9fa48("246") ? {} : (stryCov_9fa48("246"), {
    variant: stryMutAct_9fa48("247") ? {} : (stryCov_9fa48("247"), {
      default: stryMutAct_9fa48("248") ? "" : (stryCov_9fa48("248"), "bg-primary text-primary-foreground hover:bg-primary/90"),
      destructive: stryMutAct_9fa48("249") ? "" : (stryCov_9fa48("249"), "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60"),
      outline: stryMutAct_9fa48("250") ? "" : (stryCov_9fa48("250"), "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50"),
      secondary: stryMutAct_9fa48("251") ? "" : (stryCov_9fa48("251"), "bg-secondary text-secondary-foreground hover:bg-secondary/80"),
      ghost: stryMutAct_9fa48("252") ? "" : (stryCov_9fa48("252"), "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50"),
      link: stryMutAct_9fa48("253") ? "" : (stryCov_9fa48("253"), "text-primary underline-offset-4 hover:underline")
    }),
    size: stryMutAct_9fa48("254") ? {} : (stryCov_9fa48("254"), {
      default: stryMutAct_9fa48("255") ? "" : (stryCov_9fa48("255"), "h-9 px-4 py-2 has-[>svg]:px-3"),
      sm: stryMutAct_9fa48("256") ? "" : (stryCov_9fa48("256"), "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5"),
      lg: stryMutAct_9fa48("257") ? "" : (stryCov_9fa48("257"), "h-10 rounded-md px-6 has-[>svg]:px-4"),
      icon: stryMutAct_9fa48("258") ? "" : (stryCov_9fa48("258"), "size-9"),
      "icon-sm": stryMutAct_9fa48("259") ? "" : (stryCov_9fa48("259"), "size-8"),
      "icon-lg": stryMutAct_9fa48("260") ? "" : (stryCov_9fa48("260"), "size-10")
    })
  }),
  defaultVariants: stryMutAct_9fa48("261") ? {} : (stryCov_9fa48("261"), {
    variant: stryMutAct_9fa48("262") ? "" : (stryCov_9fa48("262"), "default"),
    size: stryMutAct_9fa48("263") ? "" : (stryCov_9fa48("263"), "default")
  })
}));
function Button({
  className,
  variant = stryMutAct_9fa48("264") ? "" : (stryCov_9fa48("264"), "default"),
  size = stryMutAct_9fa48("265") ? "" : (stryCov_9fa48("265"), "default"),
  asChild = stryMutAct_9fa48("266") ? true : (stryCov_9fa48("266"), false),
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean;
}) {
  if (stryMutAct_9fa48("267")) {
    {}
  } else {
    stryCov_9fa48("267");
    const Comp = asChild ? Slot : stryMutAct_9fa48("268") ? "" : (stryCov_9fa48("268"), "button");
    return <Comp data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants(stryMutAct_9fa48("269") ? {} : (stryCov_9fa48("269"), {
      variant,
      size,
      className
    })))} {...props} />;
  }
}
export { Button, buttonVariants };