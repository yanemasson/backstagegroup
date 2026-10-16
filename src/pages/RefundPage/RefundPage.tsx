import Text, {TextVariant} from "../../components/Text.tsx";
import { SEO } from '../../components/SEO';
import Anchor from "../../components/Anchor.tsx";
import Button, {ButtonVariant} from "../../components/Buttons/Button.tsx";
import {Link} from "react-router";

const RefundPage = () => {
    return (
        <>
            <SEO
                title="Возврат билетов на концерт за мероприятия в Красноярске на сайте BACKSTAGE GROUP"
                description={"Правила и сроки возврата билетов при переносе или отмене концерта в Красноярске. " +
                    "Как оформить возврат билета онлайн по закону узнать на сайте BACKSTAGE GROUP"}
                keywords="возврат, билет, деньги, электронный, правило, срок, онлайн, концерт, мероприятие, закон, отмена, перенос, оформить"
            />
            <div className='flex flex-col w-[90vw] xl:w-[1152px] items-start gap-10 mt-[76px]'>
                <div className=' flex flex-col items-start justify-center gap-5 pt-20 px-5 xl:px-0'>
                    <Text variant={TextVariant.H1}>Возврат билетов</Text>
                    <Text variant={TextVariant.Body_M}>Уважаемые зрители! Если Вы хотите вернуть билет, выберите, пожалуйста,
                        вашу ситуацию и дальше действуйте СОГЛАСНО ИНСТРУКЦИИ:
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        В соответствии с Федеральным законом от 18.07.2019 N 193-ФЗ
                        «О внесении изменений в Закон РФ «Основы законодательства РФ о культуре»
                        установлен следующий порядок возврата приобретенных билетов.
                        <br/>Если покупатель обратился:
                        <br/>Менее чем за 3 дня до начала мероприятия - деньги не возвращаются
                        <br/>от 3 до 5 дней до начала мероприятия - возвращается 30% стоимости
                        <br/>от 5 до 10 дней до начала мероприятия - возвращается 50% стоимости
                        <br/>от 10 дней и более - возвращается 100% стоимости
                        <br/>День самого мероприятия не считается. Например, Вы подали заявку 1 июня, а мероприятие 9 июня
                        - заявка будет считаться оформленной за 8 дней до даты мероприятия.
                        <br/>Возврат денежных средств по причине болезни производится в 100% стоимости билета,
                        при наличии документов подтверждающих факт болезни.
                        <br/>Сервисный сбор (если он взимался при приобретении билетов) не возвращается!
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        Если билеты  приобретались на нашем сайте https://backstagegroup.ru/ для возврата {' '}
                        <Anchor href={'https://radario.ru/customer/refunds/submit'}>
                            ВОСПОЛЬЗУЙТЕСЬ ФОРМОЙ ВОЗВРАТА
                        </Anchor> уполномоченного билетного оператора «РАДАРИО»
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        Если билеты приобретались у билетного оператора «Kassy.ru», возврат осуществляется {' '}
                        <Anchor href={'https://kras.kassy.ru/text/pravila-vozvrata-biletov/'}>
                            согласно правилам возврата компании
                        </Anchor>
                        <br/>Дополнительная информация по телефону +7 (391) 206-90-00
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        Если билеты приобретались у билетного оператора «Красбилет», возврат осуществляется {' '}
                        <Anchor href={'https://krasbilet.ru/text/pravila-vozvrata-biletov/'}>
                            согласно правилам возврата компании
                        </Anchor>
                        <br/>Дополнительная информация по телефону +7 (391) 288-88-81
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        Если билеты приобретались у билетного оператора «KASSIR.RU», возврат осуществляется {' '}
                        <Anchor href={'https://nsk.kassir.ru/pages/refund'}>
                            согласно правилам возврата компании
                        </Anchor>
                    </Text>
                    <Text variant={TextVariant.Body_M}>
                        Если вы купили билет на нашем сайте, и он не пришел Вам на почту, напишите {' '}
                        <Anchor href={'mailto:help@radario.ru'}>help@radario.ru</Anchor>
                        <br/>Служба поддержки работает с 7:00 до 23:00 (МСК)
                    </Text>
                </div>
                <div className='flex items-center gap-5 '>
                    <div className='flex self-center xl:self-start '>
                        <Link to='/'>
                            <Button className='w-[90vw] xl:w-[284px]' variant={ButtonVariant.secondary}>Главная</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RefundPage;