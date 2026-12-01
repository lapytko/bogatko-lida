module.exports = { routes: [ { method: 'GET', path: '/faqs', handler: 'faq.find', config: { auth: false } }, { method: 'GET', path: '/faqs/:id', handler: 'faq.findOne', config: { auth: false } } ] };
