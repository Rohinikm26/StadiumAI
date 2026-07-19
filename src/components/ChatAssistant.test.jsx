import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ChatAssistant from './ChatAssistant';
import * as geminiService from '../services/gemini';

// Mock the gemini service call
vi.mock('../services/gemini', () => ({
  getStadiumAssistantResponse: vi.fn(),
}));

describe('ChatAssistant Component', () => {
  it('renders initial welcome message', () => {
    render(<ChatAssistant />);
    expect(screen.getByText(/Welcome to StadiumAI for FIFA 2026!/i)).toBeInTheDocument();
  });

  it('allows user to type and send a message, and displays AI response', async () => {
    geminiService.getStadiumAssistantResponse.mockResolvedValue('The nearest food is at Section 112.');

    render(<ChatAssistant />);
    
    const input = screen.getByPlaceholderText('Ask me anything...');
    const sendButton = screen.getByTitle('Send Message');

    // Type message
    fireEvent.change(input, { target: { value: 'Where is food?' } });
    expect(input.value).toBe('Where is food?');

    // Send message
    fireEvent.click(sendButton);

    // User message should appear immediately
    expect(screen.getByText('Where is food?')).toBeInTheDocument();
    expect(input.value).toBe(''); // Input cleared

    // Loading indicator should appear
    expect(screen.getByText('Thinking...')).toBeInTheDocument();

    // AI response should eventually appear
    await waitFor(() => {
      expect(screen.getByText('The nearest food is at Section 112.')).toBeInTheDocument();
    });

    // Loading indicator should disappear
    expect(screen.queryByText('Thinking...')).not.toBeInTheDocument();
  });
});
