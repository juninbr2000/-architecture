
import styles from './Home.module.css'
import Button from '../../Components/Button/Button'
import plant from '../../assets/homebg.png'
import building from '../../assets/project1.jpg'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger, SplitText } from 'gsap/all'
import gsap from 'gsap'

gsap.registerPlugin(SplitText, ScrollTrigger)

const Home = () => {

    const headerRef = useRef(null)
    const titleRef = useRef(null)
    const subtitleRef = useRef(null)
    const buttonsRef = useRef<HTMLDivElement>(null)

    const aboutRef = useRef(null)
    const aboutTitleRef = useRef(null)
    const textRef = useRef(null)
    const aboutButtonRef = useRef(null)

    useGSAP(() => {
        if (!titleRef.current || !subtitleRef.current || !buttonsRef.current) {
            return
        }

        
        const titleSplit = SplitText.create(titleRef.current, {
            type: 'lines',
            mask: 'lines',
            deepSlice: true,
            autoSplit: true, 
            onSplit: (self) =>
                gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.1,
                    stagger: 0.12,
                    ease: 'expo.out',
                    delay: 0.25,
                }),
        })

        const subtitleSplit = SplitText.create(subtitleRef.current, {
            type: 'lines',
            mask: 'lines',
            deepSlice: true,
            autoSplit: true,
            onSplit: (self) =>
                gsap.from(self.lines, {
                    yPercent: 110,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.1,
                    ease: 'power3.out',
                    delay: 0.75,
                }),
        })

        gsap.from(buttonsRef.current.children, {
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'back.out(1.6)',
            delay: 1.15,
        })

        return () => {
            titleSplit.revert()
            subtitleSplit.revert()
        }
    }, { scope: headerRef })

    useGSAP(() => {
        if(!aboutTitleRef.current || !textRef.current || !aboutButtonRef.current){
            return
        }

        const titleSplit = SplitText.create(aboutTitleRef.current, {
            type: 'lines', 
            mask: 'lines', 
            autoSplit: true, 
            onSplit: (instace) => {
                return gsap.from(instace.lines, {
                    yPercent: 110,
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: aboutTitleRef.current,
                        scrub: 1.0,
                        start: "clamp(20% 90%)",
                        end: "clamp(50% 75%)",
                    }
                })
            },
        })

        const textSplit = SplitText.create(textRef.current, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (text) => {
                return gsap.from(text.lines, {
                    yPercent: 100,
                    stagger: 0.12,
                    scrollTrigger: {
                        trigger: textRef.current,
                        scrub: 0.9,
                        start: "clamp(50% 70%)",
                        end: "clamp(60% 45%)"
                    }
                })
            },
        })

        return () => {
            titleSplit.revert()
            textSplit.revert()
        }
        
    }, { scope: aboutRef })

    return (
        <div className={styles.container}>
            <header className={styles.hero} ref={headerRef}>
                <div className={styles.left_content}>
                    <h1 className={`${styles.title} line`} ref={titleRef}>
                        Arquitetura que{' '}
                        <span className={styles.title_destaque}>transforma espaços em experiencias.</span>
                    </h1>

                    <p className={`${styles.subtitle} line`} ref={subtitleRef}>Projetamos e construímos residências que unem <b>sofisticação</b>, <b>funcionalidade</b> e <b>atenção</b> a cada detalhe.</p>

                    <div className={styles.button_container} ref={buttonsRef}>
                        <Button type='link' link='#projetos' text='Nossos Projetos' variant='primary' />
                        <Button type='link' link='/contatos' text='Contatos' variant='secondary' />
                    </div>
                </div>

                <img src={plant} alt="Planta de casa moderna" />
            </header>

            <section className={styles.about} id='about' ref={aboutRef}>
                <div>
                    <span className='name'>Jasluc</span>
                    <h2 className='section_title' ref={aboutTitleRef}>Arquitetura pensada para transformar a maneira de viver.</h2>
                </div>
                <div>
                    <p className={styles.content} ref={textRef}>Acreditamos que cada espaço deve refletir a personalidade e o estilo de vida de quem o habita. Por isso, desenvolvemos projetos que vão além da estética, unindo sofisticação, funcionalidade e atenção aos mínimos detalhes. Da concepção à execução, buscamos transformar ideias em ambientes únicos, onde cada escolha tem um propósito e cada detalhe faz a diferença.</p>
                    <div ref={aboutButtonRef} >
                        <Button type='link' link='#projetos' text='Conheça nossos Projetos' variant='primary'/>
                    </div>
                </div>
            </section>

            <section id='projetos' className={styles.projects}>
                <div>
                    <span className='name'>Projetos</span>
                    <h2 className='section_title'>Conheça nossos Projetos mais recentes</h2>
                </div>

                <div className={styles.project_card}>
                    <div className={styles.image}>
                        <img src={building} alt="Projeto 3d do predio" />
                    </div>
                    <div className={styles.card_content}>
                        <div className={styles.title_card}>
                            <h3 className={styles.project_title}>Residencial Parque Novo</h3>
                            <p className={styles.project_detail}>Residencial de alto padrão - São Lourenço</p>
                        </div>

                        <p className={styles.description}>O Residencial Parque Novo combina arquitetura contemporânea, conforto e exclusividade em um empreendimento pensado para proporcionar uma experiência única de morar. Com ambientes cuidadosamente planejados e acabamentos sofisticados, oferece o equilíbrio ideal entre elegância, funcionalidade e qualidade de vida.</p>

                        <div className={styles.project_item}>
                            <div className={styles.item_box}>
                                <p className={styles.item_title}>Tipologia</p>
                                <p className={styles.item_value}>1, 2 e 3 Suítes</p>
                            </div>
                            <div className={styles.item_box}>
                                <p className={styles.item_title}>Localização</p>
                                <p className={styles.item_value}>Centro</p>
                            </div>
                        </div>

                        <Button type='link' link='#projetos' text='Conhecer o Projetos' variant='primary' />
                    </div>
                </div>
            </section>

            <section className={styles.section_plan}>
                <h2 className="section_title">Cuidamos de cada detalhe do seu projeto</h2>
                <div>
                    <div className='line'>
                        <h3 className={styles.plan_title}>01 - Projeto</h3>
                        <p className={styles.description}>Montamos o projeto de acordo com a sua necessidades e preferencias, deixando tudo do seu jeito</p>
                    </div>
                    <div className='line'>
                        <h3 className={styles.plan_title}>02 - Obras</h3>
                        <p className={styles.description}>Acompanhamos de perto cada etapa de construção do seu novo lar, mantendo tudo de acordo e te livrando de dor de cabeça</p>
                    </div>
                    <div className='line'>
                        <h3 className={styles.plan_title}>03 - Entrega</h3>
                        <p className={styles.description}>Desde o projeto ate a entrega do seu novo lar, cuidando de tudo para te dar a melhor experiencia</p>
                    </div>
                </div>
            </section>

            <section className={styles.cta}>
                <h2 className='section_title'>Seu próximo projeto começa com uma ideia.</h2>
                <p className={styles.description}>Vamos transformar suas ideias em espaços que unem arquitetura, personalidade e propósito. Entre em contato e descubra o que podemos construir juntos.</p>
                <Button type='link' link='/contatos' text='Entre em contato conosco' variant='primary' />
            </section>

        </div>
    )
}

export default Home