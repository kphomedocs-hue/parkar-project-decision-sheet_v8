// Parkar 154Q final rechecked output helpers
(function(){
  function questionSummary(){
    const sections = window.PARKAR_SECTIONS || [];
    const questions = window.PARKAR_QUESTIONS || [];
    return { sections: sections.length, questions: questions.length };
  }
  window.PARKAR_OUTPUT = { questionSummary };
})();
