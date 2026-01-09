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
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/**
 * A vertically stacked set of interactive headings that each reveal a section
 * of content.
 */
const meta = (stryMutAct_9fa48("30") ? {} : (stryCov_9fa48("30"), {
  title: stryMutAct_9fa48("31") ? "" : (stryCov_9fa48("31"), "ui/Accordion"),
  component: Accordion,
  tags: stryMutAct_9fa48("32") ? [] : (stryCov_9fa48("32"), [stryMutAct_9fa48("33") ? "" : (stryCov_9fa48("33"), "autodocs")]),
  argTypes: stryMutAct_9fa48("34") ? {} : (stryCov_9fa48("34"), {
    type: stryMutAct_9fa48("35") ? {} : (stryCov_9fa48("35"), {
      control: stryMutAct_9fa48("36") ? "" : (stryCov_9fa48("36"), "radio"),
      description: stryMutAct_9fa48("37") ? "" : (stryCov_9fa48("37"), "Type of accordion behavior"),
      options: stryMutAct_9fa48("38") ? [] : (stryCov_9fa48("38"), [stryMutAct_9fa48("39") ? "" : (stryCov_9fa48("39"), "single"), stryMutAct_9fa48("40") ? "" : (stryCov_9fa48("40"), "multiple")])
    }),
    collapsible: stryMutAct_9fa48("41") ? {} : (stryCov_9fa48("41"), {
      control: stryMutAct_9fa48("42") ? "" : (stryCov_9fa48("42"), "boolean"),
      description: stryMutAct_9fa48("43") ? "" : (stryCov_9fa48("43"), "Can an open accordion be collapsed using the trigger"),
      if: stryMutAct_9fa48("44") ? {} : (stryCov_9fa48("44"), {
        arg: stryMutAct_9fa48("45") ? "" : (stryCov_9fa48("45"), "type"),
        eq: stryMutAct_9fa48("46") ? "" : (stryCov_9fa48("46"), "single")
      })
    }),
    disabled: stryMutAct_9fa48("47") ? {} : (stryCov_9fa48("47"), {
      control: stryMutAct_9fa48("48") ? "" : (stryCov_9fa48("48"), "boolean")
    })
  }),
  args: stryMutAct_9fa48("49") ? {} : (stryCov_9fa48("49"), {
    type: stryMutAct_9fa48("50") ? "" : (stryCov_9fa48("50"), "single"),
    collapsible: stryMutAct_9fa48("51") ? false : (stryCov_9fa48("51"), true),
    disabled: stryMutAct_9fa48("52") ? true : (stryCov_9fa48("52"), false)
  }),
  render: stryMutAct_9fa48("53") ? () => undefined : (stryCov_9fa48("53"), args => <Accordion {...args}>
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It comes with default styles that matches the other components'
          aesthetic.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          Yes. It's animated by default, but you can disable it if you prefer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>)
})) satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default behavior of the accordion allows only one item to be open.
 */
export const Default: Story = {};
export const ShouldOnlyOpenOneWhenSingleType: Story = stryMutAct_9fa48("54") ? {} : (stryCov_9fa48("54"), {
  name: stryMutAct_9fa48("55") ? "" : (stryCov_9fa48("55"), "when accordions are clicked, should open only one item at a time"),
  args: stryMutAct_9fa48("56") ? {} : (stryCov_9fa48("56"), {
    type: "single" as const
  }),
  tags: stryMutAct_9fa48("57") ? [] : (stryCov_9fa48("57"), [stryMutAct_9fa48("58") ? "" : (stryCov_9fa48("58"), "!dev"), stryMutAct_9fa48("59") ? "" : (stryCov_9fa48("59"), "!autodocs")]),
  play: async ({
    canvasElement
  }) => {
    if (stryMutAct_9fa48("60")) {
      {}
    } else {
      stryCov_9fa48("60");
      const canvas = within(canvasElement);
      const accordions = canvas.getAllByRole(stryMutAct_9fa48("61") ? "" : (stryCov_9fa48("61"), "button"));

      // Open the tabs one at a time
      for (const trigger of accordions) {
        if (stryMutAct_9fa48("62")) {
          {}
        } else {
          stryCov_9fa48("62");
          await userEvent.click(trigger);
          await waitFor(stryMutAct_9fa48("63") ? () => undefined : (stryCov_9fa48("63"), () => expect(canvas.getAllByRole(stryMutAct_9fa48("64") ? "" : (stryCov_9fa48("64"), "region"))).toHaveLength(1)));
        }
      }

      // Close the last opened tab
      await userEvent.click(accordions[stryMutAct_9fa48("65") ? accordions.length + 1 : (stryCov_9fa48("65"), accordions.length - 1)]);
      await waitFor(stryMutAct_9fa48("66") ? () => undefined : (stryCov_9fa48("66"), () => expect(canvas.queryByRole(stryMutAct_9fa48("67") ? "" : (stryCov_9fa48("67"), "region"))).toBeNull()));
    }
  }
});
export const ShouldOpenAllWhenMultipleType: Story = stryMutAct_9fa48("68") ? {} : (stryCov_9fa48("68"), {
  name: stryMutAct_9fa48("69") ? "" : (stryCov_9fa48("69"), "when accordions are clicked, should open all items one at a time"),
  args: stryMutAct_9fa48("70") ? {} : (stryCov_9fa48("70"), {
    type: stryMutAct_9fa48("71") ? "" : (stryCov_9fa48("71"), "multiple")
  }),
  tags: stryMutAct_9fa48("72") ? [] : (stryCov_9fa48("72"), [stryMutAct_9fa48("73") ? "" : (stryCov_9fa48("73"), "!dev"), stryMutAct_9fa48("74") ? "" : (stryCov_9fa48("74"), "!autodocs")]),
  play: async ({
    canvasElement
  }) => {
    if (stryMutAct_9fa48("75")) {
      {}
    } else {
      stryCov_9fa48("75");
      const canvas = within(canvasElement);
      const accordions = canvas.getAllByRole(stryMutAct_9fa48("76") ? "" : (stryCov_9fa48("76"), "button"));

      // Open all tabs one at a time
      for (let i = 0; stryMutAct_9fa48("79") ? i >= accordions.length : stryMutAct_9fa48("78") ? i <= accordions.length : stryMutAct_9fa48("77") ? false : (stryCov_9fa48("77", "78", "79"), i < accordions.length); stryMutAct_9fa48("80") ? i-- : (stryCov_9fa48("80"), i++)) {
        if (stryMutAct_9fa48("81")) {
          {}
        } else {
          stryCov_9fa48("81");
          await userEvent.click(accordions[i]);
          await waitFor(stryMutAct_9fa48("82") ? () => undefined : (stryCov_9fa48("82"), () => expect(canvas.getAllByRole(stryMutAct_9fa48("83") ? "" : (stryCov_9fa48("83"), "region"))).toHaveLength(stryMutAct_9fa48("84") ? i - 1 : (stryCov_9fa48("84"), i + 1))));
        }
      }

      // Close all tabs one at a time
      for (let i = stryMutAct_9fa48("85") ? accordions.length + 1 : (stryCov_9fa48("85"), accordions.length - 1); stryMutAct_9fa48("88") ? i <= 0 : stryMutAct_9fa48("87") ? i >= 0 : stryMutAct_9fa48("86") ? false : (stryCov_9fa48("86", "87", "88"), i > 0); stryMutAct_9fa48("89") ? i++ : (stryCov_9fa48("89"), i--)) {
        if (stryMutAct_9fa48("90")) {
          {}
        } else {
          stryCov_9fa48("90");
          await userEvent.click(accordions[i]);
          await waitFor(stryMutAct_9fa48("91") ? () => undefined : (stryCov_9fa48("91"), () => expect(canvas.getAllByRole(stryMutAct_9fa48("92") ? "" : (stryCov_9fa48("92"), "region"))).toHaveLength(i)));
        }
      }

      // Close the last opened tab
      await userEvent.click(accordions[0]);
      await waitFor(stryMutAct_9fa48("93") ? () => undefined : (stryCov_9fa48("93"), () => expect(canvas.queryByRole(stryMutAct_9fa48("94") ? "" : (stryCov_9fa48("94"), "region"))).toBeNull()));
    }
  }
});