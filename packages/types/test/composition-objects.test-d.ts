import { expectAssignable, expectError } from 'tsd';
import type { RawNumberElement, RawTextElement, SlackIcon } from '../src/index';

// RawNumberElement
// -- sad path
expectError<RawNumberElement>({}); // missing type, value, and text
expectError<RawNumberElement>({ type: 'raw_number' }); // missing required value and text
expectError<RawNumberElement>({ type: 'raw_number', value: 42 }); // missing required text
expectError<RawNumberElement>({ type: 'raw_number', text: '42' }); // missing required value
expectError<RawNumberElement>({ type: 'raw_number', value: '42', text: '42' }); // value must be a number
// -- happy path
expectAssignable<RawNumberElement>({ type: 'raw_number', value: 42, text: '42' });

// RawTextElement
// -- sad path
expectError<RawTextElement>({}); // missing type and text
expectError<RawTextElement>({ type: 'raw_text' }); // missing required text
// -- happy path
expectAssignable<RawTextElement>({ type: 'raw_text', text: 'Item' });

// SlackIcon
// -- sad path
expectError<SlackIcon>({}); // missing type and name
expectError<SlackIcon>({ type: 'icon' }); // missing required name
expectError<SlackIcon>({ name: 'check' }); // missing required type
expectError<SlackIcon>({ type: 'icon', name: 'checkmark' }); // unknown name
// -- happy path
expectAssignable<SlackIcon>({ type: 'icon', name: 'check' });
