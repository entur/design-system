import * as main from '..';
import * as beta from '../beta';
import * as legacy from '.';

test('legacy exports the old components', () => {
  expect(Object.keys(legacy).sort()).toEqual([
    'Blockquote',
    'BlockquoteFooter',
    'CodeText',
    'EmphasizedText',
    'Heading1',
    'Heading2',
    'Heading3',
    'Heading4',
    'Heading5',
    'Heading6',
    'Label',
    'LeadParagraph',
    'Link',
    'ListItem',
    'NumberedList',
    'Paragraph',
    'PreformattedText',
    'SmallText',
    'StrongText',
    'SubLabel',
    'SubParagraph',
    'UnorderedList',
  ]);
});

test('beta re-exports every component from the main entry', () => {
  expect(Object.keys(beta).sort()).toEqual(Object.keys(main).sort());
  for (const name of Object.keys(main)) {
    expect(beta[name as keyof typeof beta]).toBe(
      main[name as keyof typeof main],
    );
  }
});
