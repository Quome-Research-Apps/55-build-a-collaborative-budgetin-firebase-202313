'use server';

/**
 * @fileOverview AI agent to suggest transaction categories based on the expense description.
 *
 * - suggestTransactionCategory - A function that suggests a transaction category based on the description.
 * - SuggestTransactionCategoryInput - The input type for the suggestTransactionCategory function.
 * - SuggestTransactionCategoryOutput - The return type for the suggestTransactionCategory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTransactionCategoryInputSchema = z.object({
  description: z
    .string()
    .describe('The description of the transaction for which a category is to be suggested.'),
});
export type SuggestTransactionCategoryInput = z.infer<
  typeof SuggestTransactionCategoryInputSchema
>;

const SuggestTransactionCategoryOutputSchema = z.object({
  category: z
    .string()
    .describe('The suggested category for the transaction based on its description.'),
});
export type SuggestTransactionCategoryOutput = z.infer<
  typeof SuggestTransactionCategoryOutputSchema
>;

export async function suggestTransactionCategory(
  input: SuggestTransactionCategoryInput
): Promise<SuggestTransactionCategoryOutput> {
  return suggestTransactionCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTransactionCategoryPrompt',
  input: {schema: SuggestTransactionCategoryInputSchema},
  output: {schema: SuggestTransactionCategoryOutputSchema},
  prompt: `Based on the following transaction description, suggest a suitable category. Be specific and pick from a list of standard finance categories such as:

- Groceries
- Entertainment
- Utilities
- Transportation
- Rent
- Salary
- Shopping
- Restaurants
- Travel
- Bills
- Healthcare
- Education
- Investments
- Personal Care
- Gifts
- Other

Transaction Description: {{{description}}}

Category:`,
});

const suggestTransactionCategoryFlow = ai.defineFlow(
  {
    name: 'suggestTransactionCategoryFlow',
    inputSchema: SuggestTransactionCategoryInputSchema,
    outputSchema: SuggestTransactionCategoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
