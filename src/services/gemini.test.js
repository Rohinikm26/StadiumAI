import { describe, it, expect } from 'vitest';
import { getStadiumAssistantResponse } from './gemini';

describe('Gemini AI Service Wrapper', () => {
  it('should return mock wait time information when asked about gates', async () => {
    const response = await getStadiumAssistantResponse('What is the wait time at gate C?');
    expect(response.toLowerCase()).toContain('gate c is quite crowded');
    expect(response.toLowerCase()).toContain('25 minutes');
  });

  it('should return multilingual response when greeted in Spanish', async () => {
    const response = await getStadiumAssistantResponse('Hola, necesito ayuda');
    expect(response).toContain('¡Hola!');
    expect(response.toLowerCase()).toContain('bienvenido al estadio');
  });

  it('should return accessibility information', async () => {
    const response = await getStadiumAssistantResponse('Where is the wheelchair ramp?');
    expect(response.toLowerCase()).toContain('accessible seating');
    expect(response.toLowerCase()).toContain('gates b and d');
  });

  it('should return a default helpful message for unrecognized prompts', async () => {
    const response = await getStadiumAssistantResponse('Tell me a joke');
    expect(response).toContain("I'm your FIFA 2026 AI Assistant!");
  });
});
