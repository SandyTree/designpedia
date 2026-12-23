/* How techniques connect: from → to, and what the first one gives the second.
   To connect other techniques, call add() with the same shape after their articles exist.
   The experiment pairings are a selection from Bland & Osterwalder, Testing Business Ideas; the reasons are in our own words. */
window.DesignpediaTechniqueLinks=(()=>{
  const links=[];
  function add(source,map){
    Object.entries(map).forEach(([from,targets])=>Object.entries(targets).forEach(([to,why])=>links.push({from,to,why,source})));
  }
  const leadsTo=slug=>links.filter(link=>link.from===slug);
  const leadUpTo=slug=>links.filter(link=>link.to===slug);
  const find=(from,to)=>links.find(link=>link.from===from&&link.to===to);

  add('book',{
    'customer-interviews':{
      'day-in-the-life':'Check whether what people told you matches what they do.',
      'discovery-survey':'Turn recurring answers into open questions for a larger group.',
      'paper-prototype':'Draw a first answer to the problem people ranked highest.',
      'brochure-test':'Borrow people’s own words for the promise on the front.',
      'customer-support-analysis':'Know which complaints to look for in the tickets.',
      'letter-of-intent':'Learn what an agreement would need to say.',
      'link-tracking':'Follow up with a link, and see who opens it.',
      'product-box':'Set the scene with problems people really described.',
      'sales-force-feedback':'Compare what customers say with what sellers hear.',
      'search-trend-analysis':'Search with the phrases people used.',
      'simple-landing-page':'Write the headline from their needs, not your features.',
      'split-test':'Set one real quote against another and compare.'
    },
    'expert-stakeholder-interviews':{
      'customer-support-analysis':'See whether internal worries also appear in customer messages.',
      'sales-force-feedback':'See whether internal priorities matter in real sales talks.'
    },
    'partner-supplier-interviews':{
      'letter-of-intent':'Know what each side can promise before writing it down.',
      'technical-spike':'Find out what you could buy or borrow before trying to build it.',
      'data-sheet':'Correct the specifications with the people who would supply them.'
    },
    'day-in-the-life':{
      'storyboard-test':'Draw the situation you observed, then add your idea to it.',
      'web-traffic-analysis':'See whether the habit you observed also shows up at scale.'
    },
    'discovery-survey':{
      'paper-prototype':'Invite the keenest respondents to try a sketch.',
      'search-trend-analysis':'Check how many others look for the problems people named.'
    },
    'search-trend-analysis':{
      'customer-interviews':'Arrive knowing which problems people already look up.',
      'boomerang-test':'Choose an existing product that people search for help with.',
      'online-ad':'Reuse the search words as ad words.',
      'simple-landing-page':'Build the page around one need that people search for.'
    },
    'web-traffic-analysis':{
      'split-test':'Try another version of the step where people leave.',
      'validation-survey':'Ask the people who left what went wrong.'
    },
    'discussion-forum-analysis':{
      'customer-interviews':'Invite people who have already written about the problem.',
      'boomerang-test':'Pick tasks that people complain about.',
      'card-sorting':'Fill the cards with needs people wrote about.',
      'day-in-the-life':'Watch for the workarounds that people describe online.',
      'feature-stub':'Offer a feature that people have built workarounds for.',
      'search-trend-analysis':'Turn forum vocabulary into search terms and judge the scale.',
      'speed-boat':'Know which frustrations to make room for.'
    },
    'sales-force-feedback':{
      'buy-a-feature':'Put the features behind lost sales up for auction.',
      'discussion-forum-analysis':'Look for the same objections where no seller is listening.',
      'speed-boat':'Prepare for the complaints that sellers hear most.',
      'split-test':'Try two versions of the pitch in real conversations.'
    },
    'customer-support-analysis':{
      'buy-a-feature':'List fixes that would answer the most common tickets.',
      'card-sorting':'Write the cards from real requests.',
      'day-in-the-life':'Know which difficult moments to watch for.',
      'discussion-forum-analysis':'Bring better questions to the forums.',
      'feature-stub':'Test interest in an answer to a frequent request.',
      'speed-boat':'Ask people to rank the problems you found, and add what is missing.',
      'web-traffic-analysis':'See how many people meet the problem without writing in.'
    },
    'online-ad':{
      'simple-landing-page':'Give the click somewhere to go, with more of the story.',
      'mock-sale':'Bring strangers to the moment of buying.',
      'pop-up-store':'Tell people nearby where and when to come.',
      'social-media-campaign':'Carry the message that worked into a longer campaign.',
      'split-test':'Compare two messages or images with similar people.'
    },
    'link-tracking':{
      'email-campaign-test':'See which message made people act, not only open.',
      'referral-program':'Find your most active people and invite them first.',
      'split-test':'Choose what to vary by looking at what people click.'
    },
    'feature-stub':{
      'clickable-prototype':'If people press the button, show them how it might work.',
      'paper-prototype':'If people press the button, sketch what comes next.'
    },
    'email-campaign-test':{
      'concierge-test':'Serve the people who reply, by hand.',
      'split-test':'Compare subject lines, offers, or pictures.'
    },
    'social-media-campaign':{
      'concierge-test':'Serve the first people who sign up, by hand.',
      'email-campaign-test':'Move followers to a list you control.',
      'pop-up-store':'Give followers a place to visit.'
    },
    'referral-program':{
      'split-test':'Compare rewards or invitation texts.'
    },
    '3d-print-prototype':{
      'life-sized-prototype':'Move from the right form to the right size and setting.',
      'partner-supplier-interviews':'Put the object on the table and ask what it takes to make it.'
    },
    'paper-prototype':{
      'clickable-prototype':'Rebuild the flow that worked, now with real taps.',
      '3d-print-prototype':'Settle the idea on paper before giving it a form.',
      'data-sheet':'Write down the details that people asked about.',
      'storyboard-test':'Place the screens in a day, with a person and a reason.'
    },
    'storyboard-test':{
      'explainer-video':'Set the version people understood in motion.',
      'paper-prototype':'Turn the key moment into something people can try.',
      'pretend-to-own':'Act out the scenes in your own day.'
    },
    'data-sheet':{
      '3d-print-prototype':'Build a form that meets the numbers people cared about.',
      'life-sized-prototype':'Show the measurements at full size.',
      'presale':'Ask interested readers to order.'
    },
    'brochure-test':{
      'concierge-test':'Deliver by hand to the people who get in touch.',
      'presale':'Ask the people who get in touch to pay.'
    },
    'explainer-video':{
      'email-campaign-test':'Write to the viewers who left an address.'
    },
    'boomerang-test':{
      'clickable-prototype':'Design a flow around the point where the rival product fails.',
      'paper-prototype':'Sketch an answer to the need the rival product leaves open.',
      'product-box':'Let people advertise what the rival product lacks.',
      'storyboard-test':'Retell the troubled moment with a better ending.',
      'technical-spike':'Study how others solved it before trying it yourself.'
    },
    'pretend-to-own':{
      '3d-print-prototype':'Give the stand-in a more exact form.',
      'life-sized-prototype':'Rebuild the stand-in at the right size, in more detail.'
    },
    'product-box':{
      'brochure-test':'Print the promise that people put on the front.',
      'data-sheet':'Lead with the facts that people chose to show.',
      'paper-prototype':'Open the box and sketch what is inside.',
      'storyboard-test':'Show the promised benefit happening to someone.'
    },
    'speed-boat':{
      'discovery-survey':'Ask a larger group about the anchors a small group named.',
      'split-test':'Try two ways of lifting the heaviest anchor.',
      'technical-spike':'Find out whether the heaviest anchor can be lifted.'
    },
    'card-sorting':{
      'explainer-video':'Tell the story in the order people gave it.',
      'paper-prototype':'Sketch screens that follow people’s own groups.',
      'storyboard-test':'Draw the need that people placed first.'
    },
    'buy-a-feature':{
      'clickable-prototype':'Invite the buyers back to try what they paid for.',
      'feature-stub':'See whether the winner also gets clicks in real use.',
      'life-sized-prototype':'Decide what is worth building at full size.'
    },
    'clickable-prototype':{
      'explainer-video':'Film the flow for people you cannot meet.',
      'mash-up':'Make the flow work with tools that already exist.'
    },
    'single-feature-mvp':{
      'crowdfunding-test':'Ask people to fund the rest.',
      'validation-survey':'Ask users how much they would miss it.',
      'web-traffic-analysis':'See where real users hesitate or return.'
    },
    'mash-up':{
      'crowdfunding-test':'Ask people to fund a version of its own.',
      'validation-survey':'Ask users what the patched-together service gave them.'
    },
    'concierge-test':{
      'mash-up':'Hand the repetitive steps to existing tools.',
      'single-feature-mvp':'Build the one step that mattered most.',
      'wizard-of-oz':'Keep the hand work, but move it out of sight.'
    },
    'life-sized-prototype':{
      'crowdfunding-test':'Film it, and ask a wider audience to back it.',
      'mock-sale':'Put a price beside it and see who reaches for it.'
    },
    'simple-landing-page':{
      'concierge-test':'Deliver by hand to the first people who sign up.',
      'email-campaign-test':'Write to the people who left an address.',
      'mock-sale':'Add a price and a buy button.',
      'presale':'Take real orders on the same page.',
      'validation-survey':'Ask people at the moment they sign up.',
      'web-traffic-analysis':'Give people a page worth measuring.',
      'wizard-of-oz':'Behind the form, do the work yourself.'
    },
    'crowdfunding-test':{
      'email-campaign-test':'Keep backers informed, and learn what they respond to.',
      'single-feature-mvp':'Give backers one working part to use.'
    },
    'split-test':{
      'customer-interviews':'Numbers show which version won. Ask people why.',
      'simple-landing-page':'Give the winning message a page of its own.'
    },
    'presale':{
      'concierge-test':'Fulfil the first orders by hand.',
      'single-feature-mvp':'Deliver the smallest thing that keeps the promise.'
    },
    'validation-survey':{
      'discovery-survey':'If the scores are low, go back to open questions.',
      'referral-program':'Ask the happiest people to bring a friend.'
    },
    'wizard-of-oz':{
      'mash-up':'Replace the hidden person with tools, step by step.',
      'single-feature-mvp':'Automate the request that came up most often.',
      'validation-survey':'Ask people after they have received the real value.'
    },
    'mock-sale':{
      'customer-interviews':'Speak to the people who tried to buy, and to those who stopped at the price.'
    },
    'letter-of-intent':{
      'presale':'Move from a written intention to payment.',
      'single-feature-mvp':'Build the first version with those who signed.'
    },
    'pop-up-store':{
      'concierge-test':'Guide each visitor through the service in person.',
      'presale':'Take orders at the counter before you can deliver.'
    },
    'technical-spike':{
      'data-sheet':'Write down only what you now know is possible.',
      'single-feature-mvp':'Put the solved problem in front of people.'
    }
  });
  /* The book pairs feature stubs, not 404 tests, with other experiments, so these three links are Designpedia’s own. */
  add('designpedia',{
    'feature-stub':{'404-test':'When even a short message takes too long to add, count the clicks alone.'},
    '404-test':{
      'feature-stub':'If people click, replace the error with an honest message.',
      'customer-interviews':'Ask what people expected to find behind the link.'
    }
  });
  return {add,links,leadsTo,leadUpTo,find};
})();
