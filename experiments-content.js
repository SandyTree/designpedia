/* Experiments and testing tools, summarised in original words from Bland & Osterwalder, Testing Business Ideas.
   Each experiment carries an invented test card. Demos and card drawings live in experiments.js. */
(() => {
  const {articles}=window.Designpedia;
  const bookUrl='https://www.strategyzer.com/library/testing-business-ideas-book';
  const cite=pages=>['Bland & Osterwalder (2020): Testing Business Ideas, '+(/[–,]/.test(pages)?'pp. ':'p. ')+pages,bookUrl];
  const checked='22 December 2026';
  const readings=[{slug:'reading-testing-business-ideas',title:'Testing Business Ideas',author:'David J. Bland & Alexander Osterwalder',format:'Book',url:bookUrl,why:'The source for this entry, with fuller instructions, case studies, and the authors’ own cost and evidence ratings.'}];
  const families={
    'Exploration':{stage:'Discovery',glyph:'persona'},
    'Data analysis':{stage:'Discovery',glyph:'projection'},
    'Interest discovery':{stage:'Discovery',glyph:'activity'},
    'Discussion prototypes':{stage:'Discovery',glyph:'prototype'},
    'Preference & prioritisation':{stage:'Discovery',glyph:'mapping'},
    'Interaction prototypes':{stage:'Validation',glyph:'panel'},
    'Call to action':{stage:'Validation',glyph:'mouse-pointer-2'},
    'Simulation':{stage:'Validation',glyph:'scenario'}
  };
  const evidenceKinds={
    say:['What people say','Words, rankings, and reactions. Good for direction and vocabulary; weak as a prediction of behaviour.'],
    do:['What people do','Observed behaviour. Stronger than opinion, though it rarely explains itself.'],
    commit:['What people commit','Money, a signature, or another real cost to the person. The strongest sign of interest.'],
    works:['What can be delivered','Direct experience of whether the thing can be made, supplied, or operated.']
  };
  const evidenceNotes={
    say:'At its best, it shows what people say. That is useful for direction and vocabulary, and weak as a prediction of behaviour.',
    do:'At its best, it shows what people do. That is stronger than opinion, though behaviour rarely explains itself.',
    commit:'At its best, it shows what people will commit: money, a signature, or something else that costs them. That is the strongest sign of interest.',
    works:'At its best, it shows what can be delivered. That is direct experience of whether something can be made, supplied, or operated.'
  };
  const times={1:'Hours to days',2:'Days to weeks',3:'Weeks to months'};
  const lensNames={D:'Desirability',F:'Feasibility',V:'Viability'};
  const list=[];
  const add=(family,slug,title,pages,lenses,time,evidence,rest)=>list.push({family,slug,title,pages,lenses,time,evidence,...rest});

  /* Exploration */
  add('Exploration','customer-interviews','Customer interviews','106–113','DV',2,'say',{
    aliases:['customer interview','user interviews','problem interview','interview script'],
    definition:'A customer interview explores what someone is trying to get done, what gets in the way, and what a better outcome would be worth to them, by asking about things that have already happened.',
    use:['Learning the language and priorities of a narrowly defined group before designing for it.','Checking whether your ranking of people’s problems resembles theirs.'],
    steps:[['Script around past events','Ask for the last time something happened, what prompted it, and how it was solved. Save any ranking exercise for after the stories.'],['Work in pairs','One person asks and follows up. The other writes exact quotes and notes body language. Screen people first so you speak to the right group.'],['Debrief, then sort','Leave about fifteen minutes between sessions to compare notes and adjust the script. Cluster the quotes afterwards. The book suggests 15–20 interviews.']],
    limit:'People describe intentions more generously than they act on them. Treat interviews as direction, and follow them with something that observes behaviour. Pitching your solution turns the conversation into a sales call.',
    card:['Workshop organisers find rescheduling harder than recruiting participants.','Interview 15 organisers about the last time a date had to change.','The problem each person ranks first, after telling their own story.','At least 10 of 15 rank rescheduling among their top three.'],
    before:['discussion-forum-analysis','search-trend-analysis'],after:['day-in-the-life','discovery-survey','paper-prototype']});
  add('Exploration','expert-stakeholder-interviews','Expert stakeholder interviews','115','DV',2,'say',{
    aliases:['stakeholder interviews','internal interviews','buy-in'],
    definition:'An expert stakeholder interview asks people inside your own organisation what they need an initiative to achieve, and what would stop them from supporting it.',
    use:['Finding strategic constraints before they surface as objections.','Separating polite interest from support that comes with time or money.'],
    steps:[['List who can stop or speed the work','Include legal, safety, finance, and support as well as sponsors.'],['Ask what success would look like to them','Use the same open questions as a customer interview, and note where their answers conflict.'],['Ask for a small action','Request an introduction, a dataset, or an hour of someone’s time. Actions show more than approval does.']],
    limit:'Stakeholders can tell you what the organisation wants. They cannot stand in for customers, and their agreement is not evidence of demand.',
    card:['The venue team will share live room availability if we reduce phone calls.','Interview five people who manage rooms and bookings.','How many offer access to real availability data.','At least three arrange access within two weeks.'],
    before:[],after:['customer-support-analysis','sales-force-feedback']});
  add('Exploration','partner-supplier-interviews','Partner & supplier interviews','114','FV',2,'works',{
    aliases:['partner interviews','supplier interviews','key partner bids'],
    definition:'A partner and supplier interview explores whether the outside help an idea depends on is available, on terms that could work.',
    use:['Testing feasibility when you do not plan to do everything in-house.','Replacing guessed costs with quotes.'],
    steps:[['Name the gap','Write down the activity or resource you cannot, or do not want to, provide yourselves.'],['Interview several candidates','Describe the need rather than your preferred solution. Ask about capacity, limits, and past work.'],['Request a bid','Compare how many partners you spoke to with how many made an offer. A bid says more than enthusiasm.']],
    limit:'A bid is not a contract. Check that a partner can deliver what they describe, because the interview only records the claim.',
    card:['Local studios will host overflow workshops for a fixed fee.','Interview eight studios and ask each for a written offer.','Number of written offers, and the fee in each.','Four offers at or below the fee our prices can carry.'],
    before:['data-sheet'],after:['letter-of-intent','technical-spike']});
  add('Exploration','day-in-the-life','A day in the life','116–121','D',2,'do',{
    aliases:['day in the life','ethnography','shadowing','follow me home','contextual observation'],
    definition:'A day in the life follows people through their ordinary routine, with their consent, to see what they do instead of relying on what they remember.',
    use:['Checking whether behaviour matches what people said in interviews.','Noticing workarounds nobody thinks to mention.'],
    steps:[['Agree the ground rules','Choose the place, clear several hours, decide how to take notes, and agree how you will avoid steering what happens.'],['Get consent','Explain why you are observing. Ask the person, and the manager of the place if there is one.'],['Watch first, ask later','Log time, activity, difficulty, and your interpretation in separate columns. Hold questions until the observation is over.']],
    limit:'Being watched can change behaviour, and a few observed days do not show how common something is. Observing people without permission is not an acceptable shortcut.',
    card:['Organisers keep a second, private list of participants outside the booking tool.','Observe four organisers for half a day each, with consent.','Every time a separate list is opened or updated.','At least three of the four rely on one.'],
    before:['customer-support-analysis','discussion-forum-analysis'],after:['storyboard-test','web-traffic-analysis'],related:['user-journeys']});
  add('Exploration','discovery-survey','Discovery survey','122–125','DV',2,'say',{
    aliases:['open-ended survey','exploratory questionnaire'],
    definition:'A discovery survey uses open questions to collect experiences in people’s own words from more people than you could interview.',
    use:['Widening a small set of interview insights.','Finding people who are willing to talk further.'],
    steps:[['Build on earlier conversations','Use what interviews taught you to choose a few open questions about real events.'],['Plan the numbers backwards','The book suggests assuming that 10–20% will respond. Set start and end dates.'],['Sort before you label','Group the answers by similarity, then name the groups. Choose one to three themes to explore next.']],
    limit:'You cannot follow up on an interesting answer in the moment, and the people who respond may differ from those who do not. It shows what people say, not what they will do.',
    card:['Participants miss changed dates because the message arrives in the wrong place.','Ask 300 past participants to describe the last change they missed.','Themes in the free-text answers.','“Did not see the message” is one of the three largest themes.'],
    before:['customer-interviews','speed-boat'],after:['search-trend-analysis','paper-prototype']});

  /* Data analysis */
  add('Data analysis','search-trend-analysis','Search trend analysis','126–129','DV',1,'do',{
    aliases:['keyword research','search volume','google trends'],
    definition:'Search trend analysis uses the volume and wording of online searches to see how many people are already looking for help with a problem.',
    use:['Estimating how widespread a problem is, using your own research instead of a purchased report.','Finding the words people use before you write an ad or a headline.'],
    steps:[['List the problems, not your product','Write phrases for the task, the frustration, and dissatisfaction with current options.'],['Fix the place and period','Compare several phrases within the same region and dates. Save the results with your notes.'],['Look for a problem worth solving','Choose the few phrases with meaningful volume and explore them with another experiment.']],
    limit:'Low volume may only mean that people do not search for this. Specialist, business-to-business, and offline problems leave little trace. A search also does not reveal why someone searched.',
    card:['People actively look for help with moving a booked class.','Compare monthly searches for six related phrases in Norway.','Relative volume over the past twelve months.','At least one rescheduling phrase reaches half the volume of our baseline phrase.'],
    before:['customer-interviews','discussion-forum-analysis'],after:['online-ad','simple-landing-page']});
  add('Data analysis','web-traffic-analysis','Web traffic analysis','130–133','DV',3,'do',{
    aliases:['web analytics','funnel analysis','drop-off analysis','heat map analysis'],
    definition:'Web traffic analysis studies how people move through an existing site to find where they continue, hesitate, or leave.',
    use:['Locating the step where a flow loses people.','Comparing visitors who arrive from different sources.'],
    steps:[['Choose one outcome','Name the event that matters, such as a completed booking, and list the steps that lead to it.'],['Measure each step','Record how many people reach it and how many leave. Allow weeks rather than days.'],['Ask why','Take the largest loss to interviews or a survey before redesigning anything.']],
    limit:'Analytics record what happened and stay silent about the reason. The method needs an existing site with real traffic, and measurement must respect consent and privacy rules.',
    card:['People abandon the booking at the date step, not at payment.','Track the four booking steps for six weeks.','Share of visitors leaving at each step.','The date step accounts for more than half of all exits.'],
    before:['simple-landing-page','single-feature-mvp'],after:['split-test','validation-survey']});
  add('Data analysis','discussion-forum-analysis','Discussion forum analysis','134–137','D',1,'do',{
    aliases:['forum analysis','community research','workaround analysis'],
    definition:'Discussion forum analysis reads public conversations about a product or problem to find unmet needs, particularly the workarounds people have built for themselves.',
    use:['Finding gaps in your own product or a competitor’s.','Preparing better interview questions.'],
    steps:[['Write the questions first','Decide what would count as an unmet need before you begin to read.'],['Collect with context','Save the thread, its date, its tone, and any workaround that is described.'],['Contact people carefully','Ask a few posters whether they would talk. Follow the community’s rules about research.']],
    limit:'Frequent posters are not typical users. A feature request is a clue to an underlying problem, not a specification. A homemade workaround is stronger evidence than a complaint.',
    card:['Organisers combine spreadsheets and chat groups to manage waiting lists.','Review 60 threads in two organiser communities.','Number of threads that describe a self-made workaround.','At least 12 threads describe one.'],
    before:['customer-support-analysis','sales-force-feedback'],after:['customer-interviews','search-trend-analysis']});
  add('Data analysis','sales-force-feedback','Sales force feedback','138–141','D',1,'say',{
    aliases:['sales feedback','near misses','win loss review'],
    definition:'Sales force feedback gathers what sellers hear from customers, including the reasons that nearly stopped a sale that did go through.',
    use:['Learning about objections in a business that sells through people.','Separating the needs of the buyer, the user, and the person who recommends.'],
    steps:[['Ask specific questions','Ask which problems customers raise, and keep decision makers, budget holders, and influencers apart.'],['Collect near misses','For recent successful sales, record what almost prevented each one.'],['Request the evidence','Ask for call notes and emails, so that recollection can be compared with a record.']],
    limit:'Sellers remember memorable customers, and may favour features that make selling easier. Treat requests as clues to a need.',
    card:['Schools almost decline because invoicing is unclear.','Review the last 20 school sales with the people who made them.','Reason given for each near miss.','Invoicing appears in at least six of the twenty.'],
    before:['customer-interviews','expert-stakeholder-interviews'],after:['buy-a-feature','split-test']});
  add('Data analysis','customer-support-analysis','Customer support analysis','142–145','D',1,'say',{
    aliases:['support ticket analysis','help desk data'],
    definition:'Customer support analysis looks for patterns in questions, complaints, and requests you have already received.',
    use:['Starting from evidence you own before collecting more.','Choosing what to observe or ask about next.'],
    steps:[['Set a period and a question','Decide what you are looking for so that vivid tickets do not take over.'],['Sort by underlying problem','Group by what the person was trying to do, not by the feature they mentioned.'],['Compare with the support team','Ask what is missing from the written record, then plan an experiment for the largest gap.']],
    limit:'Support data covers people who are already customers and chose to write. Those who gave up are absent. Remove personal details before sharing examples.',
    card:['Most date-change tickets are really about uncertainty, not permission.','Categorise three months of tickets that mention dates.','Share that ask “did it work?” rather than “may I?”.','More than half ask for confirmation.'],
    before:['customer-interviews','expert-stakeholder-interviews'],after:['speed-boat','web-traffic-analysis']});

  /* Interest discovery */
  add('Interest discovery','online-ad','Online ad test','146–151','D',2,'do',{
    aliases:['online ad','ad test','search ad','social ad','click through rate'],
    definition:'An online ad test shows a short version of a value proposition to a defined audience and measures how many act on it.',
    use:['Comparing which promise earns attention.','Bringing people to another experiment, such as a landing page.'],
    steps:[['Match the channel to the person','Use search ads for people already looking for a solution. Use targeted social ads for people who have the problem but are not searching.'],['Prepare a matching destination','The page behind the ad should repeat the same promise and offer one next step.'],['Watch daily and pause early','Set a budget, compare the click rate with your industry, and revise the ad if you are paying for silence.']],
    limit:'A click is a small gesture. It becomes more meaningful when combined with what people do on the page. Do not promise something you could not offer.',
    card:['“Move your class in two taps” earns more interest than “Flexible booking”.','Show both ads to the same audience for one week.','Click-through rate for each promise.','The specific promise gets at least 1.5 times the clicks.'],
    before:['search-trend-analysis','product-box'],after:['simple-landing-page','split-test']});
  add('Interest discovery','link-tracking','Link tracking','152–155','DV',2,'do',{
    aliases:['tracked link','click tracking','campaign url'],
    definition:'Link tracking gives each link its own identifier, so you can see which message or channel led someone to act.',
    use:['Comparing channels that lead to the same page.','Adding a behavioural measure to an email, ad, or document.'],
    steps:[['Write one clear action','People should know what they will get by following the link.'],['Give each placement its own link','Check that every one is recorded before you publish.'],['Compare clicks with what follows','Look at behaviour on the destination, not only at the number of arrivals.']],
    limit:'You learn that someone clicked, not why. Tell people about tracking where the law or good manners require it, and collect no more than you need.',
    card:['A reminder message prompts more early changes than the confirmation email does.','Put a separate tracked link in each message.','Clicks per message delivered.','The reminder reaches twice the click rate.'],
    before:['customer-interviews'],after:['split-test','email-campaign-test']});
  add('Interest discovery','feature-stub','Feature stub','156–159','D',1,'do',{
    aliases:['fake door','painted door','button test','fake door test'],
    definition:'A feature stub adds the entry point of a feature that does not exist yet. People who select it are told so, and may be asked how interested they are.',
    use:['Gauging interest in an addition to a product people already use.','Replacing a circular debate with a small measurement.'],
    steps:[['Put it where the need arises','Style the button like the rest of the product.'],['Explain immediately','Say that the feature is not ready. Offer a “learn more” link and an optional short survey, each a slightly stronger signal.'],['Make it easy to turn off','Test the switch first, watch closely, and stop within one to three days.']],
    limit:'Every person who selects it is briefly disappointed, so keep it short and never use it for something people depend on. The book suggests aiming for 15% on the button and 5% on “learn more”. Treat those as rules of thumb.',
    card:['Organisers want to offer a waiting list.','Add “Start a waiting list” to full workshops for two days.','Share of organisers who select it, then ask to learn more.','15% select it and 5% continue.'],
    before:['customer-support-analysis','discussion-forum-analysis'],after:['paper-prototype','clickable-prototype'],related:['buy-a-feature']});
  add('Interest discovery','404-test','404 test','160–161','D',1,'do',{
    aliases:['404','broken link test','dead link test'],
    definition:'A 404 test is the bluntest form of a feature stub: a link with nothing behind it. Interest is counted as the number of “page not found” errors.',
    use:['Settling a small question within hours, when even a simple message would take too long.'],
    steps:[['Check that a stub is not better','If you can add an explanatory message, use a feature stub instead.'],['Limit the damage','Choose a non-essential spot and stay nearby to remove the link.'],['Stop within hours','Count the errors, remove the link, and record what you learned.']],
    limit:'It makes the product look broken, and people receive no explanation. The book advises running it for no more than a few hours. For most design work, a feature stub is the more considerate choice.',
    card:['Anyone at all wants to export the participant list.','Publish an “Export” link for three hours on a quiet weekday.','Requests to the missing page.','At least 5% of visitors try it.'],
    before:['feature-stub'],after:['feature-stub','customer-interviews']});
  add('Interest discovery','email-campaign-test','Email campaign','162–167','D',2,'do',{
    aliases:['email campaign','drip emails','email test'],
    definition:'An email campaign test delivers a value proposition over several messages and learns from what people open, follow, and answer.',
    use:['Testing messages with people who have agreed to hear from you.','Delivering a first version of a service through a channel that already exists.'],
    steps:[['Set one goal','Decide whether you are testing interest, teaching something, or bringing people back.'],['Send something useful each time','Plan a short series and test it internally first.'],['Read the replies','Compare opens and clicks, but give replies the most attention. They contain the reasons.']],
    limit:'You need a list of people who gave permission. Open rates are an unreliable measure because some mail programs load messages automatically. Email does not replace a conversation.',
    card:['Weekly workshop suggestions are useful enough to pass on.','Send four hand-picked emails to 80 volunteers.','Replies and forwarded links.','At least 15 people reply or share during the month.'],
    before:['simple-landing-page','social-media-campaign'],after:['concierge-test','split-test']});
  add('Interest discovery','social-media-campaign','Social media campaign','168–171','DV',3,'do',{
    aliases:['social campaign','content calendar'],
    definition:'A social media campaign publishes a planned series of posts to learn which topics and channels attract the people you want to reach.',
    use:['Finding participants for other experiments.','Comparing which channel leads to sign-ups rather than applause.'],
    steps:[['Choose a purpose and channels','Go where your audience already is and decide what action you hope for.'],['Prepare a calendar','Plan content for several weeks, including time to respond.'],['Compare by outcome','Rank the posts by sign-ups or purchases, then use the comments to understand why.']],
    limit:'Views, likes, and comments are weak evidence. Conversions are stronger. Producing content for weeks takes more effort than it appears to at the start.',
    card:['Short clips from real workshops bring in first-time participants.','Post three clips a week for six weeks on two channels.','First bookings from each channel.','One channel brings at least ten first bookings.'],
    before:['online-ad'],after:['simple-landing-page','concierge-test']});
  add('Interest discovery','referral-program','Referral program','172–175','DV',3,'commit',{
    aliases:['referral programme','referral code','word of mouth'],
    definition:'A referral program gives satisfied customers something to share, then measures whether they pass it on and whether their friends act.',
    use:['Testing whether growth could come from customers instead of advertising.','Finding out who feels strongly enough to put their name to a recommendation.'],
    steps:[['Start with people who are already pleased','Choose advocates by experience, not at random.'],['Give each a unique code','Measure three steps: codes shared, codes opened, and friends who sign up or buy.'],['Give it several weeks','Friends need time to decide. Compare the result with the goal you set.']],
    limit:'A discount can attract people who leave afterwards, so check whether they stay. The book suggests targets of 15–20% for sharing and 5–15% for friends converting. Treat them as starting points.',
    card:['Regular participants will bring a friend for a shared discount.','Give 60 regulars a personal code for six weeks.','Codes shared, then friends who book.','12 regulars share, and 5 friends book.'],
    before:['validation-survey','link-tracking'],after:['split-test']});

  /* Discussion prototypes */
  add('Discussion prototypes','3d-print-prototype','3D print','176–181','DFV',2,'say',{
    aliases:['3d printing','printed prototype','physical mock-up'],
    definition:'A 3D-printed prototype makes a physical idea holdable, so that people can respond to size, shape, and handling.',
    use:['Iterating on form before investing in production.','Showing a constraint that a drawing cannot convey.'],
    steps:[['Begin with cheaper evidence','Use paper or cardboard to settle the basic idea first.'],['Print only what the question needs','Borrow time at a maker space before buying equipment.'],['Watch how it is held','One person talks, one takes notes. Record what people do with it as well as what they say.']],
    limit:'People must imagine the parts that do not work, so reactions remain fairly weak evidence of demand. A print also says little about strength or cost in the final material.',
    card:['A door tile showing today’s workshop is readable from the corridor.','Hang a printed tile outside a studio for one afternoon.','Passers-by who can name the workshop when asked.','8 of 10 read it without stopping.'],
    before:['paper-prototype','pretend-to-own'],after:['life-sized-prototype','partner-supplier-interviews'],related:['rapid-prototyping']});
  add('Discussion prototypes','paper-prototype','Paper prototype','182–185','DV',1,'do',{
    aliases:['paper prototyping','paper mock-up','human computer'],
    definition:'A paper prototype is an interface drawn on paper. A person plays the part of the software, changing the sheets as the participant points and chooses.',
    use:['Testing the concept and order of a flow within a day.','Inviting criticism, because the drawing is obviously unfinished.'],
    steps:[['Draw the states, not only the screens','Include errors and empty results, and rehearse the swaps with a colleague.'],['Give a task','Ask the participant to do something and to say what they expect. Do not explain.'],['Note where they hesitate','Record confusion and excitement separately, then change the drawing before the next person.']],
    limit:'It shows whether an idea makes sense, not whether the finished interface is usable or wanted. Timings on paper mean very little.',
    card:['People look for “change date” inside the booking, not in a menu.','Six people try to change a date using paper screens.','The first place each person points.','At least five point to the booking itself.'],
    before:['customer-interviews','card-sorting'],after:['clickable-prototype','storyboard-test'],related:['rapid-prototyping']});
  add('Discussion prototypes','storyboard-test','Storyboard','186–189','DV',1,'say',{
    aliases:['storyboarding','scenario storyboard','illustrated scenario'],
    definition:'A storyboard shows someone encountering an idea across a sequence of pictures, so that people can discuss the situation around it and not only the product.',
    use:['Comparing several value propositions quickly.','Finding out whether the moment of need is believable.'],
    steps:[['Generate alternatives','Produce around eight to twelve different propositions before drawing any of them properly.'],['Draw the context','Show what happens before and after the idea is used. Simple figures are enough.'],['Ask people to correct the story','Invite them to say what would really happen, and note which parts they dispute.']],
    limit:'A pleasant story invites agreement. Leave out the happy ending, or show more than one, so that disagreement is easy.',
    card:['The need to move a class arises on the way to work, not at a desk.','Show three storyboards with different moments to eight people.','Which one each person says has happened to them.','Six choose the commute version.'],
    before:['product-box','boomerang-test'],after:['paper-prototype','explainer-video'],related:['scenarios','user-journeys']});
  add('Discussion prototypes','data-sheet','Data sheet','190–193','DFV',1,'say',{
    aliases:['spec sheet','specification sheet','one-pager'],
    definition:'A data sheet puts the promise and the specifications of an offering on one page, as if it already existed, for customers and partners to react to.',
    use:['Discussing technical or business products where details decide the sale.','Checking with partners that the specifications can be met.'],
    steps:[['Lead with the value','Use the proposition as the title, then list the main benefits and the problems it removes.'],['Add specific numbers','Vague specifications produce vague reactions. Mark which numbers are targets.'],['Show it in short sessions','About fifteen minutes is enough. Ask what is missing and what would rule it out.']],
    limit:'Comments on a page are weak evidence of purchase. Do not present targets as measured performance.',
    card:['Schools need a stated response time before considering us.','Show a one-page sheet to seven school administrators.','The first specification each one questions.','Four or more ask about response time.'],
    before:['paper-prototype','product-box'],after:['presale','3d-print-prototype']});
  add('Discussion prototypes','brochure-test','Brochure','194–199','DFV',2,'do',{
    aliases:['brochure','leaflet test','flyer test'],
    definition:'A brochure test hands people a printed description of an imagined offering and counts how many make the effort to get in touch.',
    use:['Reaching people who are hard to target online.','Combining a face-to-face conversation with a later, unprompted action.'],
    steps:[['Plan where to meet people','Choose an event, shop, or street before you design anything.'],['Give one way to respond','Print a phone number or address, and put the problem and solution inside.'],['Count three things','Record brochures offered, brochures taken, and people who make contact afterwards.']],
    limit:'Poor print quality can make a good idea look untrustworthy. For a narrow group, the book treats a response of around 15% or more as a strong signal. Tell people who respond what stage the idea is at.',
    card:['Community centres want a shared booking service.','Hand 40 brochures to managers at a regional meeting.','Managers who call or write within two weeks.','At least six make contact.'],
    before:['customer-interviews','product-box'],after:['concierge-test','presale']});
  add('Discussion prototypes','explainer-video','Explainer video','200–203','DV',3,'do',{
    aliases:['demo video','concept video'],
    definition:'An explainer video presents a problem and a proposed solution in a short film that ends with one action the viewer can take.',
    use:['Communicating something that is easier to show than describe.','Reaching many people with a consistent explanation.'],
    steps:[['Write the script around one problem','Open with the difficulty, show the solution, then the improvement.'],['End with a link','Without an action, you only learn how many people watched.'],['Plan how people will find it','Bring viewers through ads, email, or communities, and compare what each group does next.']],
    limit:'Views and shares are weak evidence. Clicks are stronger, and what happens after them matters most. Make clear what exists today and what is only planned.',
    card:['Seeing a two-tap change makes people want to try it.','Publish a 40-second film with a link to join a pilot.','Viewers who follow the link, then sign up.','10% follow it, and a third of those sign up.'],
    before:['storyboard-test','card-sorting'],after:['simple-landing-page','email-campaign-test']});
  add('Discussion prototypes','boomerang-test','Boomerang','204–207','D',1,'do',{
    aliases:['competitor test','competitor usability test','comparative usability'],
    definition:'A boomerang test asks people to use an existing competitor’s product, so that you can learn from its strengths and gaps without building anything.',
    use:['Entering a market where alternatives already exist.','Measuring real tasks before you have a product of your own.'],
    steps:[['Choose a relevant product','It should solve the same problem, not only look similar.'],['Set realistic tasks','Record completion, time, and points of difficulty in sessions of up to thirty minutes.'],['Compare promise with experience','Note where the product falls short of what it claims, and where it does well.']],
    limit:'Keep the competitor’s name visible. Removing the branding and presenting the product as yours raises legal and ethical problems, and the authors advise against it.',
    card:['Existing tools make changing a date harder than making a booking.','Six people complete both tasks in a well-known booking tool.','Time and completion for each task.','Changing takes at least twice as long.'],
    before:['discussion-forum-analysis','search-trend-analysis'],after:['paper-prototype','product-box']});
  add('Discussion prototypes','pretend-to-own','Pretend to own','208–213','D',3,'do',{
    aliases:['pinocchio experiment','pretotype','wooden prototype','palm pilot'],
    definition:'Pretending to own means carrying or installing a non-working replica and living with it, to discover when you would actually have used it.',
    use:['Testing whether a product fits into daily life before making it work.','Collecting first-hand insight at almost no cost.'],
    steps:[['Make it in hours','Use cardboard, wood, or a printed screen. Get the size right and ignore the rest.'],['Behave as if it works','Keep it with you for weeks and reach for it whenever the need arises.'],['Keep a log','Record each use, the situation, and anything that made it awkward.']],
    limit:'The evidence describes you, and you want the idea to succeed. Ask others to try it as well. The best-known example is the wooden block Jeff Hawkins carried before the Palm Pilot was developed.',
    card:['I would check a pocket workshop list several times a day.','Carry a cardboard version for three weeks.','Logged uses per day, with the situation.','At least three a day in the final week.'],
    before:['storyboard-test'],after:['3d-print-prototype','life-sized-prototype'],related:['rapid-prototyping']});

  /* Preference and prioritisation */
  add('Preference & prioritisation','product-box','Product box','214–217','D',1,'say',{
    aliases:['design the box','innovation games','vision box'],
    definition:'In a product box session, participants design the packaging for a product they would like to buy, then try to sell it to you.',
    use:['Hearing which benefits people put first when space is limited.','Collecting wording for a value proposition.'],
    steps:[['Set the subject and the tables','Invite 15–20 target customers and supply blank boxes, pens, and stickers.'],['Let each group design','Ask for a name, a message, features, and benefits on the outside of the box.'],['Play the sceptical buyer','Each group pitches its box. Note what they emphasise and what they defend.']],
    limit:'Invented packaging shows priorities and vocabulary, not willingness to pay. Confident speakers can dominate a table. The technique comes from Luke Hohmann’s Innovation Games.',
    card:['Organisers will put “no phone calls” on the front of the box.','Run one session with four tables of organisers.','The main message on each box.','At least three of the four mention fewer calls.'],
    before:['customer-interviews','boomerang-test'],after:['storyboard-test','paper-prototype']});
  add('Preference & prioritisation','speed-boat','Speed boat','218–221','DF',1,'say',{
    aliases:['sailboat exercise','anchors exercise','sail boat'],
    definition:'In a speed boat exercise, customers write what holds them back on cards and place them as anchors under a drawing of a boat. A deeper anchor slows it more.',
    use:['Collecting criticism of an existing product in a constructive form.','Comparing which difficulties cost people the most.'],
    steps:[['Give people quiet time first','Let 15–20 customers write their anchors before anyone speaks.'],['Place and discuss','Read every card together. Do not explain, defend, or solve.'],['Rate the anchors afterwards','Without the customers present, judge the severity and urgency of each and decide what to test.']],
    limit:'It is difficult to stay neutral about your own product. Consider asking someone else to facilitate. Like product box, the exercise comes from Luke Hohmann’s Innovation Games.',
    card:['Unclear confirmation slows organisers more than missing features.','Run one session with 16 organisers.','The deepest cluster of anchors.','The largest deep cluster concerns confirmation.'],
    before:['discussion-forum-analysis','sales-force-feedback'],after:['split-test','technical-spike']});
  add('Preference & prioritisation','card-sorting','Card sorting','222–225','D',1,'say',{
    aliases:['card sort','open card sort','closed card sort'],
    definition:'Card sorting asks people to group and rank cards, revealing how they organise a subject. In this version the cards describe tasks, frustrations, and hoped-for outcomes.',
    use:['Checking your understanding of priorities against someone else’s.','Learning how people group topics before you structure a navigation or page.'],
    steps:[['Write one idea on each card','Include blank cards so that people can add what you missed.'],['Ask people to think aloud','The reasons for moving a card are more useful than its final position.'],['Compare across participants','Look for groupings and rankings that repeat. The book suggests 15–20 people.']],
    limit:'Sorting shows how people think in a quiet room, not what they choose under pressure. A grouping is not automatically a good menu.',
    card:['People see “change” and “cancel” as the same kind of action.','15 participants sort 24 booking tasks.','How often the two cards share a group.','At least 11 of 15 put them together.'],
    before:['customer-support-analysis','discussion-forum-analysis'],after:['paper-prototype','storyboard-test'],related:['tabs']});
  add('Preference & prioritisation','buy-a-feature','Buy a feature','226–229','DV',1,'say',{
    aliases:['feature auction','play money','feature prioritisation'],
    definition:'Buy a feature gives participants a limited amount of play money to spend on a priced list of possible features, so that every choice has a cost.',
    use:['Prioritising when people say that everything is important.','Hearing the reasoning when a group must pool its money.'],
    steps:[['Price the list','Prepare 15–30 features with prices that reflect effort. Make some too expensive for one person.'],['Let people spend and negotiate','Avoid commenting on their choices. Note the arguments they use on each other.'],['Look behind the purchases','Total the spending, then ask which problem each popular feature was meant to solve.']],
    limit:'Play money is not money. The result ranks options you supplied and cannot reveal something missing from the list. The exercise comes from Luke Hohmann’s Innovation Games.',
    card:['Organisers will pool money for a waiting list before statistics.','12 organisers spend a fixed budget on 18 features.','Total spent on each feature.','The waiting list is among the top three.'],
    before:['sales-force-feedback','customer-support-analysis'],after:['feature-stub','clickable-prototype']});

  /* Interaction prototypes */
  add('Interaction prototypes','clickable-prototype','Clickable prototype','236–239','DFV',1,'do',{
    aliases:['interactive mock-up','hotspot prototype','figma prototype'],
    definition:'A clickable prototype links screen designs together through active areas, so that people can move through a proposed flow without any working software behind it.',
    use:['Testing a flow at higher fidelity than paper.','Finding where people hesitate before code is written.'],
    steps:[['Link only the path you are testing','Use realistic content and decide what happens when someone leaves the path.'],['Observe a task','One person guides, one takes notes. Ask what the participant expects before each selection.'],['Compare completion with confusion','A finished task can still hide a misunderstanding. Record both.']],
    limit:'Polish invites politeness, and people may comment on colours instead of the concept. Completing a prototype task does not show that anyone would adopt the service.',
    card:['People can change a date without help.','Eight participants try the task in a linked prototype.','Unaided completions, and wrong turns.','Seven of eight finish unaided.'],
    before:['paper-prototype','boomerang-test'],after:['mash-up','explainer-video'],related:['rapid-prototyping']});
  add('Interaction prototypes','single-feature-mvp','Single feature MVP','240–243','DFV',3,'commit',{
    aliases:['minimum viable product','mvp','one-feature product'],
    definition:'A single feature MVP is a working product reduced to the one capability needed to test its central promise.',
    use:['Learning whether the core value holds up in real use.','Measuring what it costs to deliver.'],
    steps:[['Confirm the need first','Use cheaper experiments to choose one job that clearly matters.'],['Make one thing work well','Leave out the rest, and test it internally before inviting anyone.'],['Measure value and cost','Record satisfaction after use, purchases, and what it takes to operate.']],
    limit:'It takes weeks to build and longer to run, so it is a poor first experiment. “Minimum” describes the scope and does not excuse something unreliable.',
    card:['Changing dates alone is worth paying for.','Offer only that feature to 20 organisers for two months.','Paid renewals, and hours of support.','Eight renew, and support stays under one hour a week.'],
    before:['concierge-test','wizard-of-oz'],after:['validation-survey','crowdfunding-test']});
  add('Interaction prototypes','mash-up','Mash-up','244–247','DFV',3,'commit',{
    aliases:['mashup','no-code mvp','piecemeal mvp'],
    definition:'A mash-up combines existing tools and services into something that delivers real value, before you build anything custom.',
    use:['Testing a complete service with little or no development.','Discovering which parts would justify custom work.'],
    steps:[['Map the steps','List what must happen between a request and a satisfied customer.'],['Match steps with existing tools','Connect forms, calendars, payment, and messages, then test the joins.'],['Note where it falls short','Build your own part only where the experience is poor or the running cost cannot scale.']],
    limit:'You inherit the limits, prices, and data practices of every tool. Check where personal information travels.',
    card:['A form, a shared calendar, and text messages can handle rescheduling.','Run the combined service for 15 organisers for six weeks.','Changes completed without our help.','80% complete without intervention.'],
    before:['concierge-test','clickable-prototype'],after:['validation-survey','crowdfunding-test']});
  add('Interaction prototypes','concierge-test','Concierge test','248–253','DFV',2,'commit',{
    aliases:['concierge','manual service','concierge mvp'],
    definition:'A concierge test delivers the service by hand to a few customers, who know that a person is doing the work.',
    use:['Learning each step of a service before automating any of it.','Seeing how people respond to the value itself.'],
    steps:[['Plan and rehearse the steps','Track each order on a board and try the process with one friendly person.'],['Deliver it personally','Record both the total waiting time and the time spent working.'],['Decide what to automate','Look for delays and repeated work, and ask customers whether the result was worth it.']],
    limit:'Personal attention can be the reason people are pleased. The manual version will not scale, and an unexpectedly popular test can overwhelm you, so set a limit on places.',
    card:['Organisers will pay for someone to handle date changes.','Handle changes by hand for ten organisers for three weeks.','Organisers who pay to continue, and minutes per change.','Five pay, at under ten minutes per change.'],
    before:['brochure-test','simple-landing-page'],after:['wizard-of-oz','mash-up']});
  add('Interaction prototypes','life-sized-prototype','Life-sized prototype','254–259','DFV',3,'do',{
    aliases:['full-scale prototype','service mock-up','experience prototype'],
    definition:'A life-sized prototype recreates a space, object, or service at full scale, so that people can move through it.',
    use:['Testing spatial and service experiences that a screen cannot represent.','Including the people who will clean, operate, or maintain it.'],
    steps:[['Collect enough evidence to justify it','This is one of the costlier experiments, so begin with smaller ones.'],['Let people use it realistically','Observe where they walk, stop, and reach. Interview them while they are there.'],['End with a commitment','Offer a mock sale or sign-up, so that you do not rely only on impressions.']],
    limit:'Visitors know it is a set and may be impressed by the effort. Reactions remain weaker evidence than a purchase or a longer stay.',
    card:['A self-service check-in desk works for groups arriving together.','Build it in cardboard and run three arrivals of ten people.','Time until everyone is inside, and questions asked.','Under five minutes with no staff help.'],
    before:['data-sheet','buy-a-feature'],after:['mock-sale','crowdfunding-test']});

  /* Call to action */
  add('Call to action','simple-landing-page','Simple landing page','260–265','DFV',2,'do',{
    aliases:['landing page','smoke test','sign-up page'],
    definition:'A simple landing page states what you offer on a single page and asks for one action, usually an email address.',
    use:['Testing whether a value proposition makes sense to people who have never met you.','Collecting people to interview or serve next.'],
    steps:[['Use your customers’ words','Put the promise and the action at the top. Below it, describe the problem, the solution, and the benefit.'],['Bring the right visitors','The book suggests around 100 visitors a day. Record where they came from.'],['Contact those who sign up','Ask what they expected. The conversation is often worth more than the count.']],
    limit:'Giving an email address costs people little. The authors suggest aiming for 10–15% sign-ups at an early stage. Do not use invented testimonials, false scarcity, or claims you cannot support.',
    card:['“Never phone about a date again” is a clear enough promise to join a pilot.','Send 600 organisers to one page over two weeks.','Visitors who leave an address.','At least 10% sign up.'],
    before:['online-ad','customer-interviews'],after:['wizard-of-oz','split-test','validation-survey']});
  add('Call to action','crowdfunding-test','Crowdfunding','266–269','DV',3,'commit',{
    aliases:['crowdfunding campaign','pledge campaign'],
    definition:'Crowdfunding asks many people to contribute small amounts in advance, testing demand and raising money at the same time.',
    use:['Testing demand for a product with a clear story and a reachable audience.','Funding a first production run.'],
    steps:[['Set an honest target','Include production, delivery, platform fees, and the cost of rewards. Explain how the money will be used.'],['Tell the story in a video','Show the problem and the solution, and offer a small number of rewards.'],['Stay present','Bring visitors, answer questions, and keep backers informed after the campaign ends.']],
    limit:'Pledges are strong evidence of demand, but they do not show that you can deliver. A campaign can take weeks or months to prepare, and failing in public has consequences.',
    card:['250 people will fund a printed workshop planner.','Run a 30-day campaign with one main reward.','Pledges, and where backers came from.','The target is reached by day 30.'],
    before:['life-sized-prototype','explainer-video'],after:['single-feature-mvp','email-campaign-test']});
  add('Call to action','split-test','Split test','270–273','DV',2,'do',{
    aliases:['a/b test','ab testing','a/b testing','variant test'],
    definition:'A split test shows two versions to randomly divided groups during the same period and compares what each group does.',
    use:['Choosing between messages, prices, or designs when you have enough visitors.','Measuring the effect of one deliberate change.'],
    steps:[['Write down the baseline','Record how the current version performs and how large a difference would matter to you.'],['Calculate the sample first','Decide the number of people and the confidence level before you start.'],['Let it finish','Do not stop when the numbers look pleasing. Afterwards, talk to people to learn why.']],
    limit:'With little traffic, a split test can take too long to reach a conclusion. It finds the better of two versions, and both may be poor. Watch the measures you do not want to harm.',
    card:['Showing free dates first leads to more completed changes.','Divide visitors equally between two versions.','Completed changes in each group.','A 20% relative improvement at the planned sample size.'],
    before:['customer-interviews','web-traffic-analysis'],after:['customer-interviews','simple-landing-page']});
  add('Call to action','presale','Presale','274–277','DV',2,'commit',{
    aliases:['pre-order','preorder','advance sale'],
    definition:'A presale takes real orders before general release. Unlike a mock sale, the customer will be charged and will receive the product.',
    use:['Measuring demand and price when you are nearly ready to deliver.','Learning at which point buyers give up.'],
    steps:[['Be sure that you can deliver','Have a finished product, or a minimal version, within reach.'],['State the terms','Say what is bought, when it will arrive, when payment is taken, and how to cancel.'],['Follow the whole purchase','Compare views, orders, and abandoned purchases for each price.']],
    limit:'You take on real obligations, including consumer law and payment rules. Payment providers may require delivery soon after the purchase. Do not take money for something you may be unable to provide.',
    card:['Organisers will pay a yearly fee before launch.','Offer 30 places at a stated price for two weeks.','Completed orders and abandoned purchases.','12 completed orders.'],
    before:['simple-landing-page','brochure-test'],after:['concierge-test','single-feature-mvp']});
  add('Call to action','validation-survey','Validation survey','278–283','DFV',2,'say',{
    aliases:['sean ellis test','net promoter score','nps','csat','customer effort score','product market fit survey'],
    definition:'A validation survey asks existing customers closed questions, so that their answers can be compared with a number you chose in advance.',
    use:['Asking how disappointed people would be to lose the product (the Sean Ellis test).','Asking how likely they are to recommend it (Net Promoter Score), or checking your ranking of their problems.'],
    steps:[['Ask people with recent experience','For the disappointment question, the book suggests customers who have used the core product at least twice within two weeks.'],['Ask about loss before recommendation','A recommendation means little from someone who would not miss the product.'],['Follow up on low scores','Use interviews or a discovery survey to find out what is missing.']],
    limit:'Answers about hypothetical behaviour are weak evidence. The often-quoted threshold of 40% “very disappointed” is a rule of thumb. For Net Promoter Score, subtract the share scoring 0–6 from the share scoring 9–10, and look up your own industry for comparison.',
    card:['Regular organisers would miss the date-change feature.','Ask 60 organisers who used it twice in two weeks.','Share answering “very disappointed”.','At least 40%.'],
    before:['single-feature-mvp','wizard-of-oz'],after:['referral-program','discovery-survey']});

  /* Simulation */
  add('Simulation','wizard-of-oz','Wizard of Oz','284–287','DFV',2,'commit',{
    aliases:['wizard of oz test','human behind the curtain','simulated automation'],
    definition:'In a Wizard of Oz test, people use what appears to be an automated service while someone out of sight does the work by hand.',
    use:['Testing the experience of automation before building it.','Learning which requests a system would need to handle.'],
    steps:[['Build only the visible part','A form or simple page is often enough. Rehearse the hidden steps.'],['Work to a script','Respond consistently and record the time each task takes.'],['Draw a line for automation','Decide the volume at which building becomes cheaper than continuing by hand.']],
    limit:'People do not know that a human sees their request. Protect private information, avoid sensitive subjects, and explain afterwards where appropriate. If customers should know a person is involved, run a concierge test.',
    card:['Organisers trust an automatic suggestion of three new dates.','Send suggestions by hand behind a simple form for four weeks.','Suggestions accepted without edits, and minutes for each.','60% accepted unchanged.'],
    before:['concierge-test','simple-landing-page'],after:['mash-up','single-feature-mvp']});
  add('Simulation','mock-sale','Mock sale','288–293','DV',2,'commit',{
    aliases:['fake sale','price test','pricing test'],
    definition:'A mock sale presents a product at a price and records who tries to buy, without taking any payment.',
    use:['Comparing price points before the product exists.','Observing choices in a real shop or on a page.'],
    steps:[['Work out prices you could honour','A price below your costs produces demand you could never serve.'],['Stop before payment','Explain that the product is not available and offer to get in touch when it is.'],['Rank the signals','Selecting a price is moderate evidence, leaving an address is stronger, and entering payment details is strongest. In a shop, compensate people for their time.']],
    limit:'People believe for a moment that they are buying something. Explain at once, never store payment details, and get the agreement of any shop involved.',
    card:['More organisers choose the middle price than the free plan.','Show three plans, then explain that the pilot is not open yet.','Addresses left after choosing each plan.','The middle plan receives the most.'],
    before:['simple-landing-page','online-ad'],after:['customer-interviews','presale']});
  add('Simulation','letter-of-intent','Letter of intent','294–299','DFV',1,'commit',{
    aliases:['loi','pledge of purchase','non-binding agreement'],
    definition:'A letter of intent is a short, non-binding document in which a customer or partner writes down what they expect to buy or provide.',
    use:['Turning enthusiasm into a quantity, date, or price.','Testing business customers and key partners.'],
    steps:[['Use it with people you already know','Bring the letter to a conversation. Do not send it cold.'],['Keep it to a page or two','State the terms plainly and get legal advice on wording that suits your country.'],['Compare spoken and written numbers','Follow up with those who sign, and ask the others what held them back.']],
    limit:'It is usually not binding, though wording and local law matter. In the book’s case study, customers wrote down far smaller quantities than they had mentioned aloud. It does not suit ordinary consumers.',
    card:['Three schools will each commit to 20 workshops next year.','Present a one-page letter in meetings with eight schools.','Letters signed, and the number written in each.','Three signed letters for at least 20 workshops.'],
    before:['partner-supplier-interviews','customer-interviews'],after:['presale','single-feature-mvp']});
  add('Simulation','pop-up-store','Pop-up store','300–305','DFV',2,'commit',{
    aliases:['pop-up shop','temporary shop','market stall test'],
    definition:'A pop-up store is a temporary place where people can see, discuss, and possibly buy an offering for a few hours or days.',
    use:['Testing face-to-face reactions and sales together.','Hearing questions that never reach a website.'],
    steps:[['Arrange the place and permissions','Consider borrowing space within an existing shop, and check permits and insurance.'],['Plan what staff should learn','Agree on questions to ask before the pitch, and what to write down.'],['Close it and review','Compare visits, conversations, sign-ups, and sales, then change something before you run it again.']],
    limit:'Location and weather influence the result. Visits and compliments are weak evidence, while sales are strong. For business customers, a stand at a conference usually fits better.',
    card:['Passers-by will book a workshop on the spot.','Run a stand in a library entrance for one Saturday.','Conversations, and paid bookings.','Six paid bookings from 60 conversations.'],
    before:['online-ad','social-media-campaign'],after:['concierge-test','presale']});
  add('Simulation','technical-spike','Technical spike','306–309','F',2,'works',{
    aliases:['extreme programming spike','spike','proof of concept','xp spike'],
    definition:'A technical spike is a short, time-limited piece of throwaway code that answers one question about whether a solution can work.',
    use:['Testing feasibility before the rest of a design depends on it.','Comparing a tool you might build, borrow, or buy.'],
    steps:[['Define what “it works” means','Write acceptance criteria and a time limit. One day to two weeks is typical.'],['Write only enough to answer','Work in pairs if you can, and ignore polish.'],['Report and discard','Share performance, complexity, and a recommendation. Build the real version separately.']],
    limit:'A spike says nothing about whether people want the result. Without a time limit it becomes open-ended research, and throwaway code has a habit of being kept.',
    card:['We can read room availability from the venue calendar in near real time.','Spend three days connecting to one test calendar.','Delay between a change and our copy.','Under one minute for 50 test changes.'],
    before:['partner-supplier-interviews','boomerang-test'],after:['single-feature-mvp','data-sheet']});

  const titleOf=slug=>list.find(item=>item.slug===slug)?.title;
  const either=slugs=>{const names=slugs.map(slug=>titleOf(slug).toLowerCase().replace('3d','3D').replace('mvp','MVP').replace('wizard of oz','Wizard of Oz'));return names.length>2?names.slice(0,-1).join(', ')+', or '+names.at(-1):names.join(' or ');};
  for(const item of list){
    const family=families[item.family];
    const lenses=[...item.lenses].map(letter=>lensNames[letter]);
    const outcome=item.lenses==='F'?'feasibility':lenses.map(name=>name.toLowerCase()).join(lenses.length===2?' and ':', ').replace(/, (\w+)$/,' and $1');
    articles.push({
      slug:item.slug,title:item.title,collection:'Methods & techniques',entryType:'Experiment',kind:'experiment',category:'Experiments',glyph:family.glyph,
      family:item.family,stage:family.stage,lenses:item.lenses,time:item.time,evidence:item.evidence,card:item.card,before:item.before,after:item.after,
      aliases:[...item.aliases,item.family,family.stage+' experiment'],definition:item.definition,description:item.definition,checked,readings,
      related:[...new Set([...item.before,...item.after,...(item.related||[]),'choosing-an-experiment'])],
      sources:[cite(item.pages),cite(family.stage==='Discovery'?'104–105':'234–235')],
      sections:[
        {id:'overview',title:'At a glance',paragraphs:[
          `This is a ${family.stage.toLowerCase()} experiment, in the group “${item.family.toLowerCase()}”. The book uses it mainly for questions about ${outcome}. This entry condenses its description and adds Designpedia’s own cautions and an invented example.`,
          `${evidenceNotes[item.evidence]} Expect ${times[item.time].toLowerCase()} from preparation to result.`
        ],paragraphRefs:{0:[1,2]}},
        {id:'when-to-use',title:'When it helps',bullets:item.use},
        {id:'how-to',title:'How to run it',items:item.steps},
        {id:'sequence',title:'Before and after',bullets:[
          ...(item.before.length?['Often preceded by '+either(item.before)+'.']:[]),
          'Often followed by '+either(item.after)+'.'
        ]},
        {id:'limits',title:'Limits & evidence',paragraphs:[item.limit],paragraphRefs:/\b(book|authors)\b/.test(item.limit)?{0:[1]}:{}}
      ]
    });
  }

  /* The process and tools around the experiments. */
  const tool=(slug,title,category,glyph,pages,rest)=>{
    const {overview,use,steps,limit,entryType='Technique',collection='Methods & techniques',kind='experiment-tool',...more}=rest;
    articles.push({slug,title,category,glyph,entryType,collection,kind,checked,readings,description:rest.definition,...more,
      sources:[cite(pages),...(rest.extraPages||[]).map(cite)],
      sections:[{id:'overview',title:'At a glance',paragraphs:overview,paragraphRefs:{0:[1]}},{id:'when-to-use',title:'When it helps',bullets:use},{id:'how-to',title:'How to use it',items:steps},{id:'limits',title:'Limits & evidence',paragraphs:[limit]}]});
  };
  tool('choosing-an-experiment','Choosing an experiment','Experiments','search','91–97',{
    kind:'experiment-picker',aliases:['experiment library','experiment finder','select an experiment','testing methods'],
    definition:'Choosing an experiment means matching a test to the claim you are unsure about, the evidence you already have, and the time before you must decide.',
    overview:['Three questions narrow the field. Is the claim about whether people want it, whether you can make it, or whether it can sustain itself? How much do you already know? How soon is the decision?','When you know little, a quick and imperfect test is good value. As the stakes grow, repeat the question with experiments that ask people for more than an opinion.'],
    use:['Avoiding the habit of answering every question with an interview or a survey.','Planning a second experiment that is stronger than the first.'],
    steps:[['Start with the claim','Take the most important belief with the least evidence behind it.'],['Filter by question and time','Use the finder above, then read the limits of two or three candidates.'],['Take the strongest test you can afford','Within your limits, prefer what people do or commit over what they say, and postpone building for as long as you can.']],
    limit:'The groups, stages, and questions follow the book. Where its summary table and an experiment’s own page name different questions, the page is used. The three time bands and four kinds of evidence are Designpedia’s simplification, and a well-run “weak” experiment can teach more than a careless “strong” one.',
    related:['assumption-mapping','hypotheses','experiment-sequences','weighing-evidence','test-and-learning-cards']});
  tool('experiment-sequences','Experiment sequences','Experiments','timeline','98–99',{
    aliases:['experiment sequence','testing roadmap','sequence of experiments'],
    definition:'An experiment sequence arranges several tests so that each one informs the next and the evidence grows stronger along the way.',
    overview:['One experiment seldom settles an important question. A sequence moves from conversation to behaviour to commitment, and saves the expensive tests for ideas that survive the cheap ones.','The book outlines routes for several kinds of business. The three shown here are shortened and adapted.'],
    use:['Planning more than one step ahead without fixing the whole plan.','Explaining to others why you are not building yet.'],
    steps:[['Choose a starting point','Begin with what you know least about and can learn cheaply.'],['Raise the commitment','Let each test ask for more: a story, then an action, then money or time.'],['Reconsider after every step','Change or stop the sequence when the evidence points elsewhere.']],
    limit:'A sequence is a plan for learning, not a set of gates to rush through. Repeating similar tests with similar people adds less than it appears to.',
    related:['choosing-an-experiment','weighing-evidence','iterative-design','customer-interviews','presale'],
    variants:[
      ['software','Consumer software','From interview to simulated service','Interviews → online ad → landing page → clickable prototype → mock sale → Wizard of Oz.',[['Starts with','What people struggle with, in their own words.'],['Turns on','Whether strangers respond to the promise.'],['Ends with','Real use, before any automation is built.']]],
      ['physical','Physical product','From interview to temporary shop','Interviews → paper prototype → 3D print → explainer video → crowdfunding → pop-up store.',[['Starts with','Form and need, explored cheaply.'],['Turns on','Whether people will fund it in advance.'],['Ends with','Selling it face to face.']]],
      ['regulated','Regulated field','Work around the high-risk core','A day in the life → support analysis → storyboard → explainer video → partner interviews → data sheet.',[['Starts with','Observation and evidence you already hold.'],['Turns on','Separating what can be tested safely from what cannot.'],['Ends with','Partners and a presale, once the rules allow it.']]]
    ]});
  tool('experiment-loop','Test, learn, decide','Design process','iteration','28–63',{
    entryType:'Process',collection:'Processes',extraPages:['15–23'],
    aliases:['testing loop','design loop','build measure learn','experiment loop','business design'],
    definition:'This process alternates between shaping an idea and testing it. Each round turns a risky belief into an experiment, an experiment into insight, and an insight into a decision.',
    overview:['Two loops feed each other. In the first you generate alternatives, sketch them as business prototypes, and assess them. In the second you state hypotheses, run experiments, learn, and decide.','The decision is what makes it a process. Learning that changes nothing has not yet done its work.'],
    use:['Developing a new service or product with many unknowns.','Keeping design work and research connected.'],
    steps:[['Make the beliefs explicit','Write down what must be true and choose the most critical claim with the least evidence.'],['Run a suitable experiment','Agree on the measure and threshold beforehand.'],['Interpret, then act','Separate what you observed from what you conclude. Continue, change direction, or stop.']],
    limit:'The process was written for business ideas. It is less suited to exploratory or artistic work, where the question itself is still forming.',
    related:['iterative-design','hypotheses','assumption-mapping','test-and-learning-cards','persevere-pivot-kill'],
    variants:[
      ['shape','Shape the idea','Three ways to handle date changes','Self-service, a phone line with a person, or automatic suggestions.',[['Generate','Alternatives before a favourite.'],['Prototype','A sketch and a one-page business model for each.'],['Assess','Which one best serves the job we observed?']]],
      ['test','Test the idea','Will organisers accept suggested dates?','A week of suggestions prepared by hand behind a simple form.',[['Hypothesis','Most suggestions are accepted unchanged.'],['Experiment','Wizard of Oz with ten organisers.'],['Measure','Accepted suggestions, and time for each.']]],
      ['decide','Decide','Suggestions are accepted, but slowly','In this invented result, people waited until evening to answer.',[['Insight','Timing matters more than the suggestion itself.'],['Decision','Continue, and test an evening message.'],['Update','Move the timing belief up the assumption map.']]]
    ]});
  tool('test-and-learning-cards','Test cards & learning cards','Evaluation & learning','reflection','43–47, 51–55',{
    aliases:['test card','learning card','experiment card','experiment template'],
    definition:'A test card records a hypothesis, the experiment, its measure, and a threshold before you begin. A learning card records what you observed, concluded, and decided afterwards.',
    overview:['The value lies in the order. Writing the threshold first makes it harder to reinterpret a disappointing result later.','Strategyzer publishes the original templates. The fields shown here are described in Designpedia’s own words.'],
    use:['Making experiments precise enough for someone else to repeat.','Keeping a trail from belief to decision.'],
    steps:[['Fill in four fields','What we believe, how we will test it, what we will measure, and what result would support it.'],['Be exact about who, where, and what','Name the group, the setting, and the material they will see.'],['Complete the learning card','Separate the observation from the insight, then write the next action and who will take it.']],
    limit:'A complete card can still describe a weak test. The threshold is a decision aid, not proof of statistical significance.',
    related:['hypotheses','weighing-evidence','persevere-pivot-kill','choosing-an-experiment'],
    variants:[
      ['test','Test card','Before: suggested dates','We believe organisers will accept a suggested date.',[['Test','Send suggestions by hand to ten organisers for two weeks.'],['Measure','Suggestions accepted without changes.'],['Supported if','At least 60% are accepted.']]],
      ['learn','Learning card','After: suggested dates','In this invented result, 14 of 30 suggestions were accepted.',[['Observed','Most rejections concerned the time of day.'],['Insight','Dates were acceptable, while morning slots were not.'],['Action','Ask for a preferred time first, then test again.']]],
      ['vague','A weak card','What to avoid','We believe people will like the new feature.',[['Problem','“People” and “like” cannot be observed.'],['Missing','A setting, a measure, and a threshold.'],['Repair','Name the group and describe what they will do.']]]
    ]});
  tool('weighing-evidence','Weighing evidence','Evaluation & learning','projection','52–57',{
    aliases:['evidence strength','strength of evidence','confidence level','say do gap'],
    definition:'Weighing evidence means judging how far a finding can carry a decision by looking at who acted, in what setting, and what it cost them.',
    overview:['Four contrasts help: opinion or event, words or behaviour, laboratory or everyday setting, small or large commitment. In each pair, the second usually tells you more about what people will do.','Confidence also depends on the number of observations and on how many different experiments point the same way.'],
    use:['Deciding whether to act on a result or test again.','Comparing findings that seem to disagree.'],
    steps:[['Describe the evidence plainly','Write what happened, how many times, and under which conditions.'],['Place it on the four contrasts','Note the weakest point, since that is what the next experiment should improve.'],['State your confidence','Interviews alone justify little. Several experiments, including one that asked for a real commitment, justify more.']],
    limit:'These are practical heuristics rather than a statistical method. For understanding meaning and experience, a careful interview can be the right evidence and not merely the weak kind.',
    related:['validation','hypotheses','persevere-pivot-kill','experiment-sequences'],
    variants:[
      ['weak','Weaker','“I would definitely use that.”','An organiser responds to a described feature.',[['Opinion or event','Opinion about the future.'],['Commitment','None.'],['Next step','Ask about the last time the problem occurred.']]],
      ['medium','In between','An organiser selects the button','A feature stub in the real product is selected.',[['Opinion or event','An observed action in an everyday setting.'],['Commitment','A second of attention.'],['Next step','Offer something that asks for more, such as joining a pilot.']]],
      ['strong','Stronger','An organiser pays for a season','A presale with real terms.',[['Opinion or event','A completed purchase.'],['Commitment','Money, and a changed routine.'],['Next step','Check that it holds for people outside your network.']]]
    ]});
  tool('persevere-pivot-kill','Persevere, pivot, or stop','Evaluation & learning','journey','59–63',{
    aliases:['pivot','persevere','kill criteria','go no-go','pivot or persevere'],
    definition:'After an experiment, a team chooses to continue with the idea, change a significant part of it, or stop.',
    overview:['Continuing can mean testing the same claim more strongly or moving to the next one. A pivot changes the customer, the problem, or the solution, and may make earlier evidence irrelevant.','When the result is unclear, the sensible decision is to test again, not to pick the most comfortable reading.'],extraPages:['80'],
    use:['Ending a round of research with a decision.','Making it acceptable to stop.'],
    steps:[['Return to the threshold','Compare the result with what you wrote before the experiment.'],['Name what the evidence changes','Say which belief is supported, weakened, or still open.'],['Decide and record why','If you pivot, list the earlier findings that need to be tested again.']],
    limit:'Evidence informs the choice but does not make it. Ethics, resources, and the kind of work you want to do also count, and evidence loses value as circumstances change.',
    related:['weighing-evidence','test-and-learning-cards','iterative-design','experiment-rhythm'],
    variants:[
      ['persevere','Persevere','The claim held','Organisers accepted most suggested dates.',[['Next','A stronger test of the same claim, or the next risk.'],['Keep','Customer, problem, and solution.'],['Watch for','Confidence growing faster than evidence.']]],
      ['pivot','Pivot','The problem is real, the solution is not','Organisers want fewer changes, not faster ones.',[['Next','Explore preventing changes.'],['Keep','Customer and problem area.'],['Retest','Everything learned about the old solution.']]],
      ['stop','Stop','Not enough need','Changes happen twice a year for most organisers.',[['Next','Record the learning and release the time.'],['Keep','Contacts, observations, and methods.'],['Watch for','Continuing only because of the work already done.']]]
    ]});
  tool('experiment-rhythm','Experiment rhythm','Design process','calendar','65–81',{
    entryType:'Process',collection:'Processes',aliases:['experiment ceremonies','weekly learning','retrospective','stakeholder review','daily standup'],
    definition:'An experiment rhythm is a small set of recurring meetings that keep testing, learning, and deciding connected.',
    overview:['The book describes five: weekly planning, a daily check-in, a weekly learning session, a retrospective every two weeks, and a monthly review with stakeholders.','Each prepares the next. The learning session comes before planning, so that new evidence can change the plan.'],
    use:['Running several experiments over months without losing the thread.','Working alone, where nobody else asks what you learned.'],
    steps:[['Protect the learning session','Spend up to an hour turning the week’s evidence into insights and updating your map of assumptions.'],['Plan from what you learned','Choose a hypothesis, one or two experiments, and the tasks for the week.'],['Review how you work','Every second week, ask what went well, what to improve, and what to try next.']],
    limit:'Meetings are a means. For a small team, a weekly hour that covers learning and planning may be enough.',
    related:['iterative-design','experiment-board','persevere-pivot-kill','experiment-loop'],
    variants:[
      ['week','The week','Learn, then plan','Friday: what did we learn? Monday: what will we test?',[['Learning','Evidence, insights, changes to the strategy.'],['Planning','One claim, prioritised experiments, tasks.'],['Daily','Goal, tasks, and anything in the way.']]],
      ['fortnight','Every two weeks','Retrospective','A quiet look at how the work is going.',[['Going well','Written individually before discussion.'],['Improve','Framed as opportunities, not blame.'],['Try next','Up to three changes.']]],
      ['solo','Working alone','A lighter version','One hour a week, and an adviser once a month.',[['Weekly','Write down evidence, insight, and next test.'],['Every two weeks','Ask what is slowing you down.'],['Monthly','Explain your decision to someone outside the project.']]]
    ]});
  tool('experiment-board','Experiment board','Design process','panel','82–85',{
    aliases:['kanban board','experiment backlog','work in progress limit','wip limit','experiment flow'],
    definition:'An experiment board shows every planned and active experiment in columns, with a limit on how many may be active at once.',
    overview:['A simple board has four columns: backlog, setup, run, and learn. The authors prefer “learn” to “validate” because the latter tempts teams to declare success.','The limit matters more than the board. Running everything in parallel slows the work and prevents one result from shaping the next test.'],
    use:['Seeing where experiments get stuck.','Explaining progress without a status report.'],
    steps:[['Write one experiment on each note','Rank the backlog and include only the next few weeks.'],['Limit each column','Begin with one experiment in setup, one running, and one in learning.'],['Mark what is blocked','Show the reason. Split a column when experiments wait between stages.']],
    limit:'A tidy board can hide poor experiments. Look at what reached a decision, not at how many notes moved.',
    related:['experiment-rhythm','choosing-an-experiment','test-and-learning-cards'],
    variants:[
      ['start','Starting out','One at a time','Interviews are running. An online ad waits in the backlog.',[['Setup','Empty, ready for the next test.'],['Run','Organiser interviews.'],['Rule','The ad starts after the interviews have been discussed.']]],
      ['blocked','Blocked','Permission is missing','The interviews need approval before participants can be contacted.',[['Mark','A visible flag with the reason.'],['Ask','Someone who can remove the obstacle.'],['Meanwhile','Analyse support messages you already have.']]],
      ['growing','Outgrowing it','Split a column','Finished setups wait days for a free slot.',[['Change','Divide setup into “in progress” and “ready”.'],['Benefit','Waiting becomes visible.'],['Check','Discuss the board in the next retrospective.']]]
    ]});
  tool('experiment-guidelines','Experiment guidelines','Design process','book','86–87',{
    aliases:['research ethics','experiment ethics','experiment protocol','kill switch'],
    definition:'Experiment guidelines are a short agreement about who a test involves, what it collects, what it could cost, and how it can be stopped.',
    overview:['The book asks whether you are experimenting with your customers or on them. Tests that imitate a product rely on people’s trust, so the limits deserve to be written down.','A standard page also spares you from explaining the same details to legal, safety, or support colleagues each time.'],
    use:['Preparing feature stubs, mock sales, and Wizard of Oz tests.','Getting quicker agreement from people outside the team.'],
    steps:[['Describe the scope','State the group, the number of people, the dates, and the branding.'],['Describe the exposure','State what information you collect and the greatest financial or personal harm that could follow.'],['Name the off switch','Say how the test is stopped, who may stop it, and what participants will be told.']],
    limit:'Guidelines do not replace consent, privacy law, or an ethics review where one is required. If you would be uncomfortable explaining the test to a participant, redesign it.',
    related:['feature-stub','mock-sale','wizard-of-oz','test-and-learning-cards'],
    variants:[
      ['stub','Feature stub','Waiting list button, two days','Shown to 200 organisers inside the existing product.',[['Collects','Number of selections, with no names.'],['Exposure','Brief disappointment and a few support questions.'],['Off switch','One setting. The support team may use it.']]],
      ['mock','Mock sale','Three prices, two weeks','Shown to visitors who arrive from an advert.',[['Collects','An address, if the visitor chooses to leave one.'],['Exposure','Someone believes a purchase is possible.'],['Off switch','Remove the page and tell everyone who signed up.']]],
      ['wizard','Wizard of Oz','Suggested dates, four weeks','Ten organisers who joined a pilot.',[['Collects','Booking details, seen by one named person.'],['Exposure','A person reads what looks automated.'],['Afterwards','Explain how the suggestions were made.']]]
    ]});
  tool('experiment-pitfalls','Experiment pitfalls','Evaluation & learning','assumption','313–315',{
    aliases:['common mistakes','analysis paralysis','confirmation bias in experiments','testing mistakes'],
    definition:'Experiment pitfalls are recurring ways in which a team stays busy with testing but learns less than it could.',
    overview:['The book lists eight. They fall into three groups here: not testing enough, testing carelessly, and not using the result.'],
    use:['Reviewing a plan before you begin.','Starting a retrospective without blaming anyone.'],
    steps:[['Pick the pitfall you recognise','Choose one, with an example from your own work.'],['Change one habit','Reserve weekly time, set a limit for analysis, or write a competing hypothesis.'],['Check again in two weeks','Look for a difference in decisions, not in effort.']],
    limit:'The list comes from the authors’ experience of working with teams. It is a prompt for discussion, not a diagnosis.',
    related:['experiment-rhythm','weighing-evidence','hypotheses','experiment-guidelines'],
    variants:[
      ['little','Too little testing','Time runs out','Testing is squeezed in after everything else.',[['Signs','One experiment per claim, or endless analysis before the first.'],['Try','A fixed weekly slot and a time limit for analysis.'],['Also','Move quickly on decisions that are easy to reverse.']]],
      ['careless','Careless testing','Results cannot be compared','Each interview covered a different group and question.',[['Signs','Vague measures, and only opinions collected.'],['Try','A test card, and at least one test that asks for action.'],['Also','Invite others to interpret the results.']]],
      ['unused','Unused results','The report nobody acted on','Findings that disagree with the plan are explained away.',[['Signs','No decision follows, or an agency holds the learning.'],['Try','A competing hypothesis and a date for deciding.'],['Also','Keep the team close to the participants.']]]
    ]});
  tool('business-model-canvas','Business model canvas','Futures & strategy','grid','20–21, 32–35',{
    aliases:['bmc','business canvas','business model'],
    definition:'The business model canvas describes how an organisation creates, delivers, and earns from value, using nine blocks on a single page.',
    overview:['The blocks cover customer segments, value propositions, channels, customer relationships, revenue, key resources, key activities, key partners, and costs.','For testing, each side raises its own question. The customer side concerns whether people want it, the operational side whether you can do it, and the financial blocks whether it can last.'],
    use:['Finding assumptions that a product sketch leaves out.','Comparing two business models for the same idea.'],
    steps:[['Sketch quickly','Use short notes, and make a separate canvas for each alternative.'],['Mark the guesses','Turn each uncertain note into a hypothesis.'],['Update it after testing','Change the canvas when evidence arrives, and date the versions.']],
    limit:'A complete canvas looks convincing before anything has been tested. It also says little about competitors, social consequences, or environmental cost.',
    related:['value-proposition-canvas','assumption-mapping','hypotheses','experiment-loop'],
    variants:[
      ['want','Do people want it?','Customer side','Independent organisers, reached through venues.',[['Blocks','Segments, value, channels, relationships.'],['Belief','Venues will recommend us.'],['Test','Brochure at two venues.']]],
      ['make','Can we do it?','Operational side','Live availability from venue calendars.',[['Blocks','Activities, resources, partners.'],['Belief','Calendars can be read reliably.'],['Test','Technical spike.']]],
      ['last','Can it last?','Financial blocks','A yearly fee for each organiser.',[['Blocks','Revenue and costs.'],['Belief','The fee covers support time.'],['Test','Presale, with support time recorded.']]]
    ]});
  tool('value-proposition-canvas','Value proposition canvas','Research & synthesis','layers','22–23, 34',{
    aliases:['vpc','jobs pains gains','customer profile','value map','jobs to be done'],
    definition:'The value proposition canvas sets a picture of a customer beside a picture of an offering, to show where the two meet and where they do not.',
    overview:['One side lists what the customer is trying to get done, what frustrates them, and what they hope for. The other lists what you offer, how it eases the frustrations, and how it creates the hoped-for results.','It helps to complete the customer side first, from research. Beginning with the product tends to invent customers who need it.'],
    use:['Summarising interviews in a form that leads to design decisions.','Writing the content for a landing page, brochure, or ad.'],
    steps:[['Describe one group','List jobs, pains, and gains, then rank them by importance to the customer.'],['Connect the offering','Link each part to a pain or gain. Remove or question whatever has no link.'],['Test the connections','Interview people about the ranking, then test whether the offering matters to them.']],
    limit:'Before research, both sides are guesses. The canvas also simplifies: it covers one group at a time and leaves out emotion, conflict, and context that a journey map can hold.',
    related:['business-model-canvas','customer-interviews','personas','user-journeys','affinity-sorting'],
    variants:[
      ['customer','Customer side','An independent organiser','Runs six workshops a year alongside other work.',[['Job','Fill a workshop and keep participants informed.'],['Pain','Every date change means a dozen messages.'],['Gain','Feels professional without an assistant.']]],
      ['offer','Offering side','Date changes in two taps','A link that lets participants choose again.',[['Offers','A change page and automatic messages.'],['Eases','The dozen messages.'],['Creates','A consistent, professional tone.']]],
      ['gap','Finding a gap','A statistics page','An idea that nothing on the customer side asks for.',[['Link','None found.'],['Question','Did we miss a job, or invent a feature?'],['Next','Ask in the next interviews before designing it.']]]
    ]});
  tool('team-alignment-map','Team alignment map','Design process','persona','12–13',{
    aliases:['team map','project kickoff','joint objectives'],
    definition:'A team alignment map is a shared page on which a group agrees what it will do together, who does what, what it needs, and what could go wrong.',
    overview:['The columns are joint objectives, commitments, resources, and risks, within a stated mission and period. The tool was created by Stefano Mastrogiacomo.','It is read twice: forwards to plan, then backwards to turn risks and missing resources into new objectives and commitments.'],
    use:['Starting a project with people who have not worked together.','Uncovering misunderstandings while they are still cheap.'],
    steps:[['Agree the mission and period','Keep the period short enough to picture.'],['Fill the columns together','Each person states their own commitments. Do not assign them on behalf of others.'],['Work backwards','For each risk or gap, add something the team will do about it, then set dates.']],
    limit:'Agreement on paper does not settle conflicts of priority or power. Return to the map when circumstances change.',
    related:['experiment-rhythm','experiment-guidelines','experiment-loop'],
    variants:[
      ['forward','Forwards','Two-week pilot','Test suggested dates with ten organisers.',[['Objective','Learn whether suggestions are accepted.'],['Commitment','One person recruits, one replies, one takes notes.'],['Resource','Four evenings, and a shared inbox.']]],
      ['risk','Risks','What could stop us?','Organisers may not answer during holidays.',[['Risk','Too few responses to learn from.'],['Also','The person replying falls ill.'],['Prompt','What are we avoiding saying?']]],
      ['back','Backwards','Turn risks into actions','Remove a risk by changing the plan.',[['New objective','Finish before the holiday.'],['New commitment','A second person can reply.'],['Agreed','Dates confirmed aloud by everyone.']]]
    ]});
  tool('affinity-sorting','Affinity sorting','Research & synthesis','group','112–113, 123',{
    aliases:['affinity diagram','affinity mapping','kj method','thematic grouping','dot voting'],
    definition:'Affinity sorting groups individual notes by similarity until themes appear, so that the structure comes from the material and not from categories chosen in advance.',
    overview:['Each quote or observation goes on its own note, marked with its source. The group moves the notes, usually without much discussion at first, and names the clusters at the end.','It suits interviews, open survey answers, and observations. Half an hour to an hour is often enough for a first pass.'],
    use:['Making sense of qualitative notes together.','Choosing which theme to investigate next, for example by dot voting.'],
    steps:[['One idea on each note','Keep quotes separate from interpretations and include a code for the participant.'],['Group before you name','Move notes that belong together. Leave odd ones alone instead of forcing them in.'],['Name, count, and question','Write a sentence for each theme, check how many people it comes from, and look for contradictions.']],
    limit:'A large cluster may come from one talkative participant. The themes are an interpretation, and another group could reasonably arrive at different ones.',
    related:['customer-interviews','discovery-survey','value-proposition-canvas','weighing-evidence'],
    variants:[
      ['notes','Notes','One idea each','Three invented notes from two organisers.',[['O1','“I rang everyone twice.”'],['O2','Keeps a paper list by the phone.'],['O1','“I never know who has seen it.”']]],
      ['groups','Groups','Similar notes together','The notes gather around uncertainty.',[['Together','Ringing twice, and not knowing who has seen it.'],['Alone','The paper list, for now.'],['Question','Is the list a cause or a workaround?']]],
      ['theme','Theme','A sentence, not a label','“Organisers repeat messages because they cannot see who has read them.”',[['Better than','“Communication”.'],['Basis','Two participants in this example.'],['Next','Ask others how they know a message arrived.']]]
    ]});
  tool('staged-funding','Staged funding','Futures & strategy','projection','325–327',{
    aliases:['innovation funding','metered funding','portfolio funding','seed funding','investment committee'],
    definition:'Staged funding releases small amounts to several ideas and adds more only as the evidence for each one improves.',
    overview:['The book contrasts this with a yearly budget placed on one or two large bets. It describes three stages, seed, launch, and growth, where the evidence expected increases with the money.','A small group with the authority to decide reviews the evidence with each team and answers in the meeting.'],
    use:['Supporting several uncertain projects in an organisation, school, or studio.','Agreeing what a project must show before it receives more.'],
    steps:[['Start several small projects','Expect most of them to end, and make that acceptable.'],['State the evidence for each stage','Early on, look for understanding of the need. Later, for willingness to pay and the ability to deliver.'],['Decide in the room','Keep the group small, include someone from outside, and let evidence outrank opinion.']],
    limit:'Stages can favour ideas that produce quick numbers over slower or public-interest work. The amounts in the book reflect larger companies, so set your own.',
    related:['business-model-canvas','persevere-pivot-kill','weighing-evidence','scenarios'],
    variants:[
      ['seed','Seed','Do people have the problem?','Six small projects, a few weeks each.',[['Fund','Time and small expenses.'],['Expect','Evidence of a need and early interest.'],['Outcome','Most stop, and two continue.']]],
      ['launch','Launch','Will people pay, and can we deliver?','Two projects with small working services.',[['Fund','A part-time team for some months.'],['Expect','Purchases and known delivery costs.'],['Outcome','One continues.']]],
      ['growth','Growth','Does it hold at scale?','One project with regular customers.',[['Fund','A dedicated team.'],['Expect','Customers who stay, and costs that hold.'],['Outcome','Becomes part of normal operations.']]]
    ]});

  /* Connect entries that were already in the library. */
  const find=slug=>articles.find(article=>article.slug===slug);
  const extend=(slug,pages,section,related)=>{
    const article=find(slug);article.sources.push(cite(pages));
    const ref=article.sources.length,at=article.sections.findIndex(s=>s.id==='limits');
    article.sections.splice(at,0,{...section,bulletRefs:{0:[ref]}});
    article.related.push(...related.filter(item=>!article.related.includes(item)));
  };
  extend('hypotheses','30–31',{id:'well-formed',title:'Three checks for a business hypothesis',bullets:['Testable: evidence could show it to be true or false.','Precise: it says who, what, and when, so that you would recognise success.','Discrete: it contains one claim. Split “we can buy and deliver it cheaply” into two.','Balanced: write a competing version that predicts the opposite, so that you are not only looking for agreement.']},['test-and-learning-cards','choosing-an-experiment']);
  extend('assumption-mapping','36–39',{id:'as-a-team',title:'Running it as a team exercise',bullets:['Write one belief on each note, using a different colour for desirability, feasibility, and viability.','Place all the desirability beliefs first, then feasibility, then viability.','Challenge the beliefs that supposedly have evidence. Ask to see it.','Take the important beliefs with little evidence to the experiment finder.']},['choosing-an-experiment','business-model-canvas']);
  find('rapid-prototyping').related.push('paper-prototype','clickable-prototype','pretend-to-own');
  const reading=find('reading-testing-business-ideas');
  reading.related.push('choosing-an-experiment','experiment-loop','weighing-evidence');
  reading.sections.find(section=>section.id==='scope').paragraphs=[`Designpedia summarises all ${list.length} of the book’s experiments, and most of its process tools, in original words. The summaries leave out the authors’ detailed ratings, templates, illustrations, and most of the case studies, so use the book when you plan a real test.`];

  window.DesignpediaExperiments={families,evidenceKinds,times,lensNames,list};
})();
