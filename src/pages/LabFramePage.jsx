export default function LabFramePage({ title, src }) {
    return (
        <section>
            <h1>{title}</h1>
            <iframe
                title={title}
                src={src}
                style={{
                    width: '100%',
                    height: '80vh',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    background: '#fff',
                }}
            />
        </section>
    );
}