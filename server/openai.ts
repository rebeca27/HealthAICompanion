export interface HealthRecommendation {
  title: string;
  items: string[];
}

export interface InfoCardData {
  title: string;
  content: string;
  items?: string[];
  linkText?: string;
  linkUrl?: string;
}

export interface HealthResponse {
  message: string;
  recommendations?: HealthRecommendation[];
  infoCards?: InfoCardData[];
  disclaimer?: string;
}

// Knowledge base for common health topics
const healthKnowledgeBase = {
  general: {
    message: "I'm your HealthAssist AI, ready to provide evidence-based health information. While I can offer general guidance, remember that I'm not a substitute for professional medical advice.",
    recommendations: [
      {
        title: "General Health Tips",
        items: [
          "Stay hydrated by drinking at least 8 glasses of water daily",
          "Aim for 7-9 hours of quality sleep each night",
          "Practice regular handwashing to prevent infections",
          "Schedule regular check-ups with your healthcare provider"
        ]
      }
    ],
    infoCards: [
      {
        title: "Preventive Healthcare",
        content: "Preventive healthcare focuses on measures taken to prevent diseases rather than treating them.",
        items: [
          "Regular screenings based on age and risk factors",
          "Vaccinations according to recommended schedules",
          "Healthy lifestyle choices including balanced diet and exercise"
        ],
        linkText: "Learn more about preventive care",
        linkUrl: "https://www.cdc.gov/prevention/"
      }
    ]
  },
  
  nutrition: {
    message: "Nutrition plays a crucial role in maintaining good health. A balanced diet provides essential nutrients your body needs to function properly.",
    recommendations: [
      {
        title: "Balanced Diet Recommendations",
        items: [
          "Include a variety of fruits and vegetables daily",
          "Choose whole grains over refined grains",
          "Include lean proteins such as fish, poultry, beans, and nuts",
          "Limit added sugars, salt, and unhealthy fats",
          "Practice portion control to maintain a healthy weight"
        ]
      }
    ],
    infoCards: [
      {
        title: "Understanding Macronutrients",
        content: "Macronutrients are nutrients that your body needs in large amounts: carbohydrates, proteins, and fats.",
        items: [
          "Carbohydrates are the body's main source of energy",
          "Proteins are essential for building and repairing tissues",
          "Healthy fats support cell growth and protect organs"
        ]
      }
    ]
  },
  
  exercise: {
    message: "Regular physical activity is one of the most important things you can do for your health. It can help control weight, reduce risk of disease, strengthen bones and muscles, and improve mental health.",
    recommendations: [
      {
        title: "Physical Activity Guidelines",
        items: [
          "Aim for at least 150 minutes of moderate-intensity activity weekly",
          "Include muscle-strengthening activities at least twice a week",
          "Break up sitting time with short activity breaks",
          "Find activities you enjoy to help maintain consistency",
          "Start slowly and gradually increase intensity if you're new to exercise"
        ]
      }
    ],
    infoCards: [
      {
        title: "Benefits of Exercise",
        content: "Regular physical activity has numerous health benefits for people of all ages and abilities.",
        items: [
          "Reduces risk of heart disease, type 2 diabetes, and some cancers",
          "Strengthens muscles and bones",
          "Improves mental health and mood",
          "Enhances ability to perform daily activities"
        ],
        linkText: "Physical activity guidelines",
        linkUrl: "https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines"
      }
    ]
  },
  
  sleep: {
    message: "Quality sleep is essential for good health. It helps your body repair itself, supports healthy brain function, and maintains physical health.",
    recommendations: [
      {
        title: "Sleep Hygiene Tips",
        items: [
          "Maintain a consistent sleep schedule, even on weekends",
          "Create a relaxing bedtime routine",
          "Keep your bedroom cool, dark, and quiet",
          "Limit exposure to screens before bedtime",
          "Avoid caffeine and large meals close to bedtime"
        ]
      }
    ],
    infoCards: [
      {
        title: "Sleep and Health",
        content: "Chronic sleep deficiency is linked to increased risk of heart disease, kidney disease, high blood pressure, diabetes, and stroke.",
        items: [
          "Adults typically need 7-9 hours of sleep per night",
          "Quality of sleep is as important as quantity",
          "Sleep disorders can be effectively treated"
        ],
        linkText: "Sleep health resources",
        linkUrl: "https://www.sleepfoundation.org/"
      }
    ]
  },
  
  stress: {
    message: "Managing stress is important for both mental and physical health. While some stress is normal, chronic stress can affect your health in many ways.",
    recommendations: [
      {
        title: "Stress Management Techniques",
        items: [
          "Practice deep breathing or meditation",
          "Engage in regular physical activity",
          "Maintain social connections",
          "Get enough sleep and eat a balanced diet",
          "Consider limiting alcohol and caffeine",
          "Set realistic goals and priorities"
        ]
      }
    ],
    infoCards: [
      {
        title: "Understanding Stress",
        content: "Stress is your body's reaction to harmful situations, whether real or perceived. When you feel threatened, a chemical reaction occurs that allows you to act in a way to prevent injury.",
        items: [
          "Not all stress is harmful - short-term stress can help you perform better",
          "Chronic stress can contribute to serious health problems",
          "Recognizing stress symptoms is the first step to management"
        ]
      }
    ]
  },
  
  heart: {
    message: "Heart health is vital for overall wellbeing. Cardiovascular disease is one of the leading causes of death globally, but many risk factors can be modified through lifestyle changes.",
    recommendations: [
      {
        title: "Heart Health Recommendations",
        items: [
          "Maintain a healthy blood pressure and cholesterol level",
          "Follow a heart-healthy diet low in saturated fats and sodium",
          "Exercise regularly as recommended by health guidelines",
          "Avoid tobacco use and limit alcohol consumption",
          "Manage stress effectively",
          "Get regular health screenings"
        ]
      }
    ],
    infoCards: [
      {
        title: "Warning Signs of Heart Problems",
        content: "Recognizing symptoms of heart issues early can be lifesaving. Not all heart problems come with clear warning signs.",
        items: [
          "Chest discomfort or pain",
          "Shortness of breath",
          "Pain or discomfort in the jaw, neck, back, arm, or shoulder",
          "Feeling weak, lightheaded, or faint",
          "Unexplained fatigue"
        ],
        linkText: "Heart health information",
        linkUrl: "https://www.heart.org/"
      }
    ]
  },
  
  diabetes: {
    message: "Diabetes is a chronic condition that affects how your body processes blood sugar. Understanding and managing diabetes is crucial for preventing complications.",
    recommendations: [
      {
        title: "Diabetes Management",
        items: [
          "Monitor blood glucose levels as recommended",
          "Follow a balanced meal plan developed with healthcare providers",
          "Take medications as prescribed",
          "Engage in regular physical activity",
          "Attend all scheduled medical appointments",
          "Learn to recognize and respond to hypo/hyperglycemia"
        ]
      }
    ],
    infoCards: [
      {
        title: "Diabetes Prevention",
        content: "Type 2 diabetes can often be prevented or delayed with healthy lifestyle choices.",
        items: [
          "Maintain a healthy weight",
          "Eat a balanced diet rich in fruits, vegetables, and whole grains",
          "Exercise regularly",
          "Get regular screenings if you have risk factors"
        ],
        linkText: "Diabetes resources",
        linkUrl: "https://www.diabetes.org/"
      }
    ]
  },
  
  mental: {
    message: "Mental health is an essential component of overall health. Taking care of your mental wellbeing is just as important as physical health maintenance.",
    recommendations: [
      {
        title: "Mental Wellbeing Tips",
        items: [
          "Practice self-care regularly",
          "Stay connected with supportive friends and family",
          "Seek professional help when needed",
          "Learn and use stress management techniques",
          "Get regular physical activity",
          "Ensure adequate sleep and nutrition"
        ]
      }
    ],
    infoCards: [
      {
        title: "Understanding Mental Health",
        content: "Mental health includes emotional, psychological, and social well-being. It affects how we think, feel, act, handle stress, relate to others, and make choices.",
        items: [
          "Mental health problems are common but treatable",
          "Early intervention can help prevent worsening of conditions",
          "Therapy, medication, and lifestyle changes can all be effective treatments"
        ],
        linkText: "Mental health resources",
        linkUrl: "https://www.nimh.nih.gov/health"
      }
    ]
  }
};

// Default medical disclaimer
const MEDICAL_DISCLAIMER = "HealthAssist AI provides general health information only. This information is not medical advice and should not be used for diagnosis or treatment. Always consult with a qualified healthcare provider for medical advice tailored to your specific needs.";

// Simple keyword matching to identify topics
function identifyHealthTopic(message: string): string {
  message = message.toLowerCase();
  
  // Define keyword mappings to topics
  const topicKeywords: Record<string, string[]> = {
    nutrition: ['food', 'diet', 'eat', 'nutrition', 'meal', 'vitamin', 'nutrient', 'carb', 'protein', 'fat'],
    exercise: ['exercise', 'workout', 'fitness', 'active', 'run', 'gym', 'physical activity', 'training', 'cardio', 'strength'],
    sleep: ['sleep', 'insomnia', 'rest', 'tired', 'fatigue', 'nap', 'bedtime', 'wake', 'snore'],
    stress: ['stress', 'anxiety', 'worry', 'tension', 'relax', 'calm', 'meditate', 'overwhelm', 'pressure'],
    heart: ['heart', 'cardiac', 'cardiovascular', 'blood pressure', 'cholesterol', 'chest pain', 'artery', 'circulation'],
    diabetes: ['diabetes', 'blood sugar', 'glucose', 'insulin', 'a1c', 'hyperglycemia', 'hypoglycemia'],
    mental: ['mental health', 'depression', 'anxiety', 'mood', 'therapy', 'counseling', 'emotion', 'psychological', 'brain']
  };
  
  // Check for matches
  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    if (keywords.some(keyword => message.includes(keyword))) {
      return topic;
    }
  }
  
  // Default to general health if no specific topic identified
  return 'general';
}

// Generate a custom health response based on the user's message
export async function generateHealthResponse(userMessage: string, userContext?: any): Promise<HealthResponse> {
  try {
    // Identify the most relevant health topic
    const topic = identifyHealthTopic(userMessage);
    
    // Get the base response from knowledge base
    const baseResponse = healthKnowledgeBase[topic] || healthKnowledgeBase.general;
    
    // Create a personalized greeting
    let personalizedMessage = baseResponse.message;
    
    // Add a personalized introduction if we have user context
    if (userContext && userContext.displayName) {
      personalizedMessage = `Hello ${userContext.displayName}, ${personalizedMessage}`;
    }
    
    // Handle specific question types
    if (userMessage.toLowerCase().includes('how') && userMessage.toLowerCase().includes('improve')) {
      personalizedMessage = `To improve your ${topic} health, I recommend focusing on the tips below. ${personalizedMessage}`;
    } else if (userMessage.toLowerCase().includes('what') && userMessage.toLowerCase().includes('should')) {
      personalizedMessage = `When it comes to ${topic}, there are several important factors to consider. ${personalizedMessage}`;
    }
    
    // Construct the complete response
    const response: HealthResponse = {
      message: personalizedMessage,
      recommendations: baseResponse.recommendations,
      infoCards: baseResponse.infoCards,
      disclaimer: MEDICAL_DISCLAIMER
    };
    
    return response;
  } catch (error) {
    console.error("Error generating health response:", error);
    return {
      message: "I apologize, but I'm having trouble generating a response right now. Please try again with a more specific health-related question.",
      disclaimer: MEDICAL_DISCLAIMER
    };
  }
}
