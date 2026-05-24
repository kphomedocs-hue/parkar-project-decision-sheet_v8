// Parkar 154Q final rechecked filtering helpers
(function(){
  function getQuestionsForSection(section, questions){
    const map = new Map(questions.map(q => [q.code, q]));
    return section.questionIds.map(id => map.get(id)).filter(Boolean);
  }
  function getAllQuestions(){ return window.PARKAR_QUESTIONS || []; }
  function getAllSections(){ return window.PARKAR_SECTIONS || []; }
  window.PARKAR_FILTERING = { getQuestionsForSection, getAllQuestions, getAllSections };
})();
