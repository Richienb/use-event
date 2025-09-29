import {expectType} from 'tsd';
import useEvent, {useDocumentEvent, useWindowEvent} from '../source/index.js';

type Data = CustomEvent<number>;

useEvent<Data>(document.body, 'test', event => {
	expectType<Data>(event);
	expectType<number>(event.detail);
});

useDocumentEvent('resize', event => {
	expectType<UIEvent>(event);
});

useWindowEvent('resize', event => {
	expectType<UIEvent>(event);
});
