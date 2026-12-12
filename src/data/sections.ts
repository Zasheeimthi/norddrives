export const lifestyles=[
 ['Performance','Explore sports cars','Sports'],
 ['Electric','Compare electric cars','Electric'],
 ['Luxury','Browse premium sedans','Sedan'],
 ['Adventure','Find an SUV','SUV']
];

export const features=[
 ['AI sales assistant','A buyer asks, “Which electric SUVs are under 500,000 SEK?” Merq checks your available cars and explains which models fit, in Swedish or English.','konversationer','View conversations','inside'],
 ['Vehicle inventory sync','Connect your Bytbil feed or dealership website. Merqora checks Bytbil hourly, so a sold vehicle drops out of recommendations after the next sync.','lager','Browse stock','profile'],
 ['Test drive scheduling','Merq checks the sales team’s availability and offers a time in the chat. Once the buyer confirms, the appointment appears in the salesperson’s calendar.','kalender','Open calendar','keys'],
 ['Lead routing','Merqora matches the enquiry to a salesperson by location, availability, expertise and workload. The lead includes the cars viewed, buyer preferences and a conversation summary.','leads','Explore leads','building'],
 ['Sales follow-up','Open a lead to read the original conversation, see who owns the next step and update the status from first contact through negotiation to won or lost.','leads/0','Open a sample lead','keys'],
 ['Dealership analytics','Compare buyer demand with available stock. Review first reply times, test drives and won deals to see where buyers drop out and where your team needs support.','analys','Explore analytics','service']
] as const;

export const questions=[
 ['How does Merqora work with my website?','Add the chat widget with a single script. Choose the assistant’s name and colour, then connect your inventory so it can answer questions about your cars.'],
 ['What if a buyer visits after hours?','Merq can answer questions and offer available test drive slots while the showroom is closed. Your team can pick up the conversation from the lead record.'],
 ['Can I manage several locations?','Yes. Set opening hours and staff availability for each location so buyers can arrange a visit with the right team.'],
 ['Can I try it without a dealer account?','Yes. Open the sandbox and select a sample lead. Read the conversation, check the vehicle and follow the booking into the calendar. Dealer login is for existing accounts.']
];
export const handoff=[
 ['01','Buyer','“Can I test drive the EX30 on Tuesday morning?”'],
 ['02','Merq','“The Stockholm team has a 10:00 slot. Would you like me to book it?”'],
 ['03','Sales team','Once the buyer confirms, the salesperson sees the booking, vehicle and chat history.']
];
