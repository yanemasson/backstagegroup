import TicketButtonWrapper from "../../../components/Buttons/TicketButtonWrapper.tsx";
import {useMediaBreakpoint} from "../../../hooks/useMediaBreakpoint.ts";
import Button, {ButtonVariant} from "../../../components/Buttons/Button.tsx";

interface FixedTicketButtonProps {
    eventId: number;
    orgId?: number;
    eventLink?: string;
    operator: "radario" | "intickets" | "kassir";
}

const FixedTicketButton = ({eventId, orgId, operator, eventLink}: FixedTicketButtonProps) => {
    const md = useMediaBreakpoint('md')

    return (
        <div className={`flex justify-center items-center z-30 fixed bottom-0 left-0 w-screen h-20 transition-all duration-300
            md:left-1/2 md:-translate-x-1/2 md:w-[90vw] xl:w-[1152px] md:justify-start
            ${md ? 'bg-none' : 'bg-darkgray'}`}
        >
            <div className='md:pr-5 md:py-4 md:bg-darkgray'>
                <TicketButtonWrapper operator={operator} eventId={eventId} orgId={orgId} eventLink={eventLink}>
                    <Button className='w-[90vw] h-[45px] md:w-[335px] md:h-[53px]' variant={ButtonVariant.primary}>Купить билет</Button>
                </TicketButtonWrapper>
            </div>
        </div>
    );
};

export default FixedTicketButton;