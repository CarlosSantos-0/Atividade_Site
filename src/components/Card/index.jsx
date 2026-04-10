
import styles from '../Card/styles.module.css'

function Card( props ) {

    return(
        <>
            <div className={styles.container}>
                <img src={props.capa} alt={props.title} className={styles.capa}/>
                <div>
                    <h2 className={styles.title}>{props.title}</h2>
                    <h3 className={styles.autor}>{props.autor}</h3>
                    <p className={styles.descricao}>tracks: {props.tracks}</p>
                    <div className={styles.generos}>
                        <p className={styles.descricao}>{props.description}</p>
                    </div>
                    <p className={styles.descricao}>lançado em {props.release}</p>
                    <button className={styles.button}>{props.texto}</button>
                </div>
            </div>
        </>
    )
}
export default Card