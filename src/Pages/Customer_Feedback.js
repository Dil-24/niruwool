import FeedbackCard from "../components/Feedback";


const Customer_Feedback = () => {
  return (
    <section className="container">
      <h2 className="section-title">Customer Feedback</h2>

      <div className="grid">
        <FeedbackCard
          image="/feedback1.jpg"
          name="Happy Customer"
         
        />
         <FeedbackCard
          image="/feedback2.jpg"
          name="Happy Customer"
          
        />
         <FeedbackCard
          image="/feedback3.jfif"
          name="Happy Customer"
          
        />
         <FeedbackCard
          image="/feedback4.jfif"
          name="Happy Customer"
          
        />
         
      </div>
    </section>
  );
};

export default Customer_Feedback;
