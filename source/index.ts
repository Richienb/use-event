import {useEffect} from 'react';

type Callback<EventType extends Event> = (event: EventType) => unknown;

export default function useEvent<EventData extends Event = Event>(target: EventTarget, eventName: string, callback: Callback<EventData>) {
	useEffect(() => {
		target.addEventListener(eventName, callback as Callback<Event>);

		return () => {
			target.removeEventListener(eventName, callback as Callback<Event>);
		};
	}, [target, eventName, callback]);
}

export function useDocumentEvent<EventName extends keyof DocumentEventMap>(eventName: EventName, callback: Callback<DocumentEventMap[EventName]>) {
	useEvent(globalThis.document, eventName, callback);
}

export function useWindowEvent<EventName extends keyof WindowEventMap>(eventName: EventName, callback: Callback<WindowEventMap[EventName]>) {
	useEvent(globalThis, eventName, callback);
}
