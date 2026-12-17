import { ReactNode, useEffect, useRef } from 'react';

interface TicketButtonWrapperProps {
    eventId: number;
    orgId?: number;
    eventLink?: string;
    children: ReactNode;
    operator: "radario" | "intickets" | "kassir" | "qtickets";
    className?: string;
}

const TicketButtonWrapper = ({ eventId, orgId = 11666, eventLink, operator, children, className }: TicketButtonWrapperProps) => {
    const eventIdString = eventId.toString();
    const linkRef = useRef<HTMLAnchorElement>(null);


    //radario
    useEffect(() => {
        if (operator !== 'radario') return;

        if (!document.getElementById('radario-script')) {
            const script = document.createElement('script');
            script.id = 'radario-script';
            script.src = 'https://radario.ru/frontend/src/api/openapi/openapi.js';
            script.async = true;
            script.onload = () => {
                if (window.radario) {
                    window.radario.Widgets.Event({
                        params: { textBtnColor: '#FFFFFF' },
                        standalone: false,
                        createButton: false,
                        eventId: eventIdString
                    });
                }
            };
            document.head.appendChild(script);
        }
    }, [eventIdString, operator]);

    //kassir
    useEffect(() => {
        if (operator === 'kassir' && linkRef.current) {
            const link = linkRef.current;
            link.onclick = function () {
                if (window.ksr && typeof window.ksr.summon === 'function') {
                    try {
                        return window.ksr.summon();
                    } catch (error) {
                        console.error('Kassir summon error:', error);
                    }
                }
                return false;
            };
        }
    }, [operator, eventIdString]);

//qtickets
    useEffect(() => {
        if (operator !== 'qtickets') return;

        const SCRIPT_ID = 'qtickets-script';
        const init = () => window.qTickets?.init();

        const existing = document.getElementById(SCRIPT_ID);

        if (!existing) {
            const script = document.createElement('script');
            script.id = SCRIPT_ID;
            script.src = 'https://cdn.qtickets.tech/openapi.js';
            script.async = true;
            script.onload = init;
            document.head.appendChild(script);
        } else if (window.qTickets) {
            // скрипт уже загружен, кнопка добавлена позже
            init();
        } else {
            // скрипт ещё грузится
            existing.addEventListener('load', init, { once: true });
        }
    }, [operator, eventIdString]);


    if (operator === 'kassir') {
        return (
            <a
                ref={linkRef}
                className={`w-fit ${className ?? ''} widget-tr`}
                href={eventLink}
                target="_blank"
                data-kassir-event={eventIdString}
                data-kassir-operator="kassir"
            >
                {children}
            </a>
        );
    }

    if (operator === 'qtickets') {
        return (
            <a
                className={`w-fit ${className ?? ''} qtickets-button`}
                href={eventLink || `https://qtickets.ru/event/${eventIdString}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                {children}
            </a>
        );
    }

    // intickets / radario (дефолт)
    let href = `#event/${eventIdString}`;
    let linkProps: any = {};

    if (operator === 'intickets') {
        href = `https://iframeab-pre${orgId}.intickets.ru/seance/${eventIdString}/#abiframe`;
        linkProps = { rel: "noopener noreferrer", target: "_blank" };
    }

    return (
        <a
            className={`w-fit ${className ?? ''} widget-tr`}
            href={
                eventId == 801
                    ? 'https://widget2.kassy.ru/auth/backstagegroup/?back=/novokuznetsk/event/7567/'
                    : href
            }
            {...linkProps}
        >
            {children}
        </a>
    );
};

export default TicketButtonWrapper;