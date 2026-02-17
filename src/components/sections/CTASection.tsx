
const CTASection = () => {
    const googleFormsUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScDjwcUeLjkYnU8qe7cYUxTJnVH04bfN8y2ONed8Deu5dalRg/viewform?usp=publish-editor';

    return (
        <section className="py-20 bg-amber-500 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-6">Ready to Recalibrate?</h2>
                <p className="text-xl mb-8">
                    Don't miss this opportunity to transform your life. Sign up today!
                </p>
                <button 
                    id="register" 
                    onClick={() => window.location.href = googleFormsUrl}
                    className="bg-white text-amber-500 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition transform hover:scale-105"
                >
                    Register Now
                </button>
            </div>
        </section>
    );
};

export default CTASection;
