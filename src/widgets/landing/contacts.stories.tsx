import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';

import { Contacts } from './sections';

const meta = {
  component: Contacts,
  title: 'Лендинг/Контакты',
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Contacts>;

export default meta;

export const ContactLinks: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    const telegram = canvas.getByRole('link', { name: 'Telegram @lomakhova' });
    const email = canvas.getByRole('link', { name: 'E-mail match.a@gmail.com' });

    await expect(telegram).toBeVisible();
    await expect(telegram).toHaveAttribute('href', 'https://t.me/lomakhova');
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('href', 'mailto:match.a@gmail.com');
  },
};
