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
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Displays a button or a component that looks like a button.
 */
const meta: Meta<typeof Button> = (stryMutAct_9fa48("113") ? {} : (stryCov_9fa48("113"), {
  title: stryMutAct_9fa48("114") ? "" : (stryCov_9fa48("114"), "ui/Button"),
  component: Button,
  tags: stryMutAct_9fa48("115") ? [] : (stryCov_9fa48("115"), [stryMutAct_9fa48("116") ? "" : (stryCov_9fa48("116"), "autodocs")]),
  argTypes: stryMutAct_9fa48("117") ? {} : (stryCov_9fa48("117"), {
    variant: stryMutAct_9fa48("118") ? {} : (stryCov_9fa48("118"), {
      control: stryMutAct_9fa48("119") ? "" : (stryCov_9fa48("119"), "select"),
      options: stryMutAct_9fa48("120") ? [] : (stryCov_9fa48("120"), [stryMutAct_9fa48("121") ? "" : (stryCov_9fa48("121"), "default"), stryMutAct_9fa48("122") ? "" : (stryCov_9fa48("122"), "destructive"), stryMutAct_9fa48("123") ? "" : (stryCov_9fa48("123"), "outline"), stryMutAct_9fa48("124") ? "" : (stryCov_9fa48("124"), "secondary"), stryMutAct_9fa48("125") ? "" : (stryCov_9fa48("125"), "ghost"), stryMutAct_9fa48("126") ? "" : (stryCov_9fa48("126"), "link")])
    }),
    size: stryMutAct_9fa48("127") ? {} : (stryCov_9fa48("127"), {
      control: stryMutAct_9fa48("128") ? "" : (stryCov_9fa48("128"), "select"),
      options: stryMutAct_9fa48("129") ? [] : (stryCov_9fa48("129"), [stryMutAct_9fa48("130") ? "" : (stryCov_9fa48("130"), "default"), stryMutAct_9fa48("131") ? "" : (stryCov_9fa48("131"), "sm"), stryMutAct_9fa48("132") ? "" : (stryCov_9fa48("132"), "lg"), stryMutAct_9fa48("133") ? "" : (stryCov_9fa48("133"), "icon")]),
      if: stryMutAct_9fa48("134") ? {} : (stryCov_9fa48("134"), {
        arg: stryMutAct_9fa48("135") ? "" : (stryCov_9fa48("135"), "variant"),
        neq: stryMutAct_9fa48("136") ? "" : (stryCov_9fa48("136"), "link")
      })
    }),
    children: stryMutAct_9fa48("137") ? {} : (stryCov_9fa48("137"), {
      control: stryMutAct_9fa48("138") ? "" : (stryCov_9fa48("138"), "text")
    }),
    disabled: stryMutAct_9fa48("139") ? {} : (stryCov_9fa48("139"), {
      control: stryMutAct_9fa48("140") ? "" : (stryCov_9fa48("140"), "boolean")
    }),
    asChild: stryMutAct_9fa48("141") ? {} : (stryCov_9fa48("141"), {
      table: stryMutAct_9fa48("142") ? {} : (stryCov_9fa48("142"), {
        disable: stryMutAct_9fa48("143") ? false : (stryCov_9fa48("143"), true)
      })
    })
  }),
  parameters: stryMutAct_9fa48("144") ? {} : (stryCov_9fa48("144"), {
    layout: stryMutAct_9fa48("145") ? "" : (stryCov_9fa48("145"), "centered")
  }),
  args: stryMutAct_9fa48("146") ? {} : (stryCov_9fa48("146"), {
    variant: stryMutAct_9fa48("147") ? "" : (stryCov_9fa48("147"), "default"),
    size: stryMutAct_9fa48("148") ? "" : (stryCov_9fa48("148"), "default"),
    children: stryMutAct_9fa48("149") ? "" : (stryCov_9fa48("149"), "Button"),
    disabled: stryMutAct_9fa48("150") ? true : (stryCov_9fa48("150"), false)
  })
})) satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default form of the button, used for primary actions and commands.
 */
export const Default: Story = {};

/**
 * Use the `outline` button to reduce emphasis on secondary actions, such as
 * canceling or dismissing a dialog.
 */
export const Outline: Story = stryMutAct_9fa48("151") ? {} : (stryCov_9fa48("151"), {
  args: stryMutAct_9fa48("152") ? {} : (stryCov_9fa48("152"), {
    variant: stryMutAct_9fa48("153") ? "" : (stryCov_9fa48("153"), "outline")
  })
});

/**
 * Use the `ghost` button is minimalistic and subtle, for less intrusive
 * actions.
 */
export const Ghost: Story = stryMutAct_9fa48("154") ? {} : (stryCov_9fa48("154"), {
  args: stryMutAct_9fa48("155") ? {} : (stryCov_9fa48("155"), {
    variant: stryMutAct_9fa48("156") ? "" : (stryCov_9fa48("156"), "ghost")
  })
});

/**
 * Use the `secondary` button to call for less emphasized actions, styled to
 * complement the primary button while being less conspicuous.
 */
export const Secondary: Story = stryMutAct_9fa48("157") ? {} : (stryCov_9fa48("157"), {
  args: stryMutAct_9fa48("158") ? {} : (stryCov_9fa48("158"), {
    variant: stryMutAct_9fa48("159") ? "" : (stryCov_9fa48("159"), "secondary")
  })
});

/**
 * Use the `destructive` button to indicate errors, alerts, or the need for
 * immediate attention.
 */
export const Destructive: Story = stryMutAct_9fa48("160") ? {} : (stryCov_9fa48("160"), {
  args: stryMutAct_9fa48("161") ? {} : (stryCov_9fa48("161"), {
    variant: stryMutAct_9fa48("162") ? "" : (stryCov_9fa48("162"), "destructive")
  })
});

/**
 * Use the `link` button to reduce emphasis on tertiary actions, such as
 * hyperlink or navigation, providing a text-only interactive element.
 */
export const Link: Story = stryMutAct_9fa48("163") ? {} : (stryCov_9fa48("163"), {
  args: stryMutAct_9fa48("164") ? {} : (stryCov_9fa48("164"), {
    variant: stryMutAct_9fa48("165") ? "" : (stryCov_9fa48("165"), "link")
  })
});

/**
 * Add the `disabled` prop to a button to prevent interactions and add a
 * loading indicator, such as a spinner, to signify an in-progress action.
 */
export const Loading: Story = stryMutAct_9fa48("166") ? {} : (stryCov_9fa48("166"), {
  render: stryMutAct_9fa48("167") ? () => undefined : (stryCov_9fa48("167"), args => <Button {...args}>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Button
    </Button>),
  args: stryMutAct_9fa48("168") ? {} : (stryCov_9fa48("168"), {
    ...Outline.args,
    disabled: stryMutAct_9fa48("169") ? false : (stryCov_9fa48("169"), true)
  })
});

/**
 * Add an icon element to a button to enhance visual communication and
 * providing additional context for the action.
 */
export const WithIcon: Story = stryMutAct_9fa48("170") ? {} : (stryCov_9fa48("170"), {
  render: stryMutAct_9fa48("171") ? () => undefined : (stryCov_9fa48("171"), args => <Button {...args}>
      <Mail className="mr-2 h-4 w-4" /> Login with Email Button
    </Button>),
  args: stryMutAct_9fa48("172") ? {} : (stryCov_9fa48("172"), {
    ...Secondary.args
  })
});

/**
 * Use the `sm` size for a smaller button, suitable for interfaces needing
 * compact elements without sacrificing usability.
 */
export const Small: Story = stryMutAct_9fa48("173") ? {} : (stryCov_9fa48("173"), {
  args: stryMutAct_9fa48("174") ? {} : (stryCov_9fa48("174"), {
    size: stryMutAct_9fa48("175") ? "" : (stryCov_9fa48("175"), "sm")
  })
});

/**
 * Use the `lg` size for a larger button, offering better visibility and
 * easier interaction for users.
 */
export const Large: Story = stryMutAct_9fa48("176") ? {} : (stryCov_9fa48("176"), {
  args: stryMutAct_9fa48("177") ? {} : (stryCov_9fa48("177"), {
    size: stryMutAct_9fa48("178") ? "" : (stryCov_9fa48("178"), "lg")
  })
});

/**
 * Use the "icon" size for a button with only an icon.
 */
export const Icon: Story = stryMutAct_9fa48("179") ? {} : (stryCov_9fa48("179"), {
  args: stryMutAct_9fa48("180") ? {} : (stryCov_9fa48("180"), {
    ...Secondary.args,
    size: stryMutAct_9fa48("181") ? "" : (stryCov_9fa48("181"), "icon"),
    title: stryMutAct_9fa48("182") ? "" : (stryCov_9fa48("182"), "Mail"),
    children: <Mail />
  })
});

/**
 * Use the `icon-sm` size for a smaller icon-only button.
 */
export const IconSmall: Story = stryMutAct_9fa48("183") ? {} : (stryCov_9fa48("183"), {
  args: stryMutAct_9fa48("184") ? {} : (stryCov_9fa48("184"), {
    variant: stryMutAct_9fa48("185") ? "" : (stryCov_9fa48("185"), "secondary"),
    size: stryMutAct_9fa48("186") ? "" : (stryCov_9fa48("186"), "icon-sm"),
    title: stryMutAct_9fa48("187") ? "" : (stryCov_9fa48("187"), "Mail"),
    children: <Mail />
  })
});

/**
 * Use the `icon-lg` size for a larger icon-only button.
 */
export const IconLarge: Story = stryMutAct_9fa48("188") ? {} : (stryCov_9fa48("188"), {
  args: stryMutAct_9fa48("189") ? {} : (stryCov_9fa48("189"), {
    variant: stryMutAct_9fa48("190") ? "" : (stryCov_9fa48("190"), "secondary"),
    size: stryMutAct_9fa48("191") ? "" : (stryCov_9fa48("191"), "icon-lg"),
    title: stryMutAct_9fa48("192") ? "" : (stryCov_9fa48("192"), "Mail"),
    children: <Mail />
  })
});

/**
 * Add the `disabled` prop to prevent interactions with the button.
 */
export const Disabled: Story = stryMutAct_9fa48("193") ? {} : (stryCov_9fa48("193"), {
  args: stryMutAct_9fa48("194") ? {} : (stryCov_9fa48("194"), {
    disabled: stryMutAct_9fa48("195") ? false : (stryCov_9fa48("195"), true)
  })
});