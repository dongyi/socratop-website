export const cadencePortugueseTitle = 'Cadence180 | Metrônomo para corrida, cadência e pace';

export const cadencePortugueseDescription =
  'Corra no seu ritmo com um metrônomo ajustável, pace por GPS e avisos por voz. Acompanhe sua frequência cardíaca com AirPods Pro 3 e iOS 26 ou posterior.';

export const cadencePortugueseFaq = [
  {
    question: 'O que é o Cadence180?',
    answer: 'É um app de corrida com metrônomo, registro por GPS e avisos por voz para ajudar você a manter seu ritmo.',
  },
  {
    question: 'Posso acompanhar a frequência cardíaca com AirPods Pro 3?',
    answer: 'Sim. Conecte os AirPods Pro 3 a um iPhone com iOS 26 ou posterior, ative o monitoramento e conceda ao Cadence180 acesso aos dados no app Saúde.',
  },
  {
    question: 'Como analisar um arquivo FIT?',
    answer: 'Envie um arquivo FIT no analisador de treinos para consultar frequência cardíaca, pace, potência e dados da sessão.',
  },
  {
    question: 'Posso conectar minha conta do Strava?',
    answer: 'Sim. Conecte o Strava no seu perfil para acessar os recursos que usam os dados das suas atividades.',
  },
];

export const cadencePortugueseStrings: Partial<Record<string, string>> = {
  cadence_app_store_cta: 'Baixar na App Store',
  cadence_setup_title: 'Prepare-se para a primeira corrida',
  cadence_setup_pair: 'Conecte os AirPods Pro 3 ao iPhone e coloque-os nos ouvidos.',
  cadence_setup_permissions: 'Autorize o acesso à frequência cardíaca e aos treinos no app Saúde. Ative a localização para registrar a rota por GPS.',
  cadence_setup_start: 'Ative os avisos por voz no Cadence180 e comece uma corrida ao ar livre.',
  cadence_metric_sources: 'Os AirPods Pro 3 medem a frequência cardíaca. O Cadence180 calcula o pace com base na distância e no tempo, e a cadência com base nos passos.',
  smart_metronome_new: 'Metrônomo para corrida',
  smart_metronome_desc_new: 'Ajuste as batidas para treinar no ritmo que funciona para você.',
  gps_tracking_new: 'Registro por GPS',
  gps_tracking_desc_new: 'Acompanhe o pace e registre sua rota em tempo real.',
  music_integration_new: 'Músicas e podcasts',
  music_integration_desc_new: 'Ouça sua biblioteca enquanto segue as batidas do metrônomo.',
  background_support: 'Áudio em segundo plano',
  background_support_desc: 'Continue ouvindo o metrônomo com a tela bloqueada.',
  see_in_action: 'Conheça o Cadence180',
  screenshot_home_title: 'Painel de corrida',
  screenshot_home_desc: 'Veja as métricas do treino e ajuste sua meta de cadência.',
  screenshot_coach_title: 'Avisos por voz',
  screenshot_coach_desc: 'Ouça seus dados durante o treino sem tirar o iPhone do bolso.',
  screenshot_settings_title: 'Preferências de treino',
  screenshot_settings_desc: 'Ajuste o metrônomo, o áudio e os avisos do seu jeito.',
  data_platform_title: 'Plataforma de análise de treinos',
  data_platform_subtitle: 'Analise arquivos FIT e visualize as métricas dos seus treinos.',
  strava_integration: 'Integração com o Strava',
  strava_integration_desc: 'Conecte sua conta para sincronizar dados das suas atividades.',
  data_visualization: 'Visualização de dados',
  data_visualization_desc: 'Consulte gráficos e métricas de desempenho dos seus treinos.',
  equipment_management: 'Gestão de equipamentos',
  equipment_management_desc: 'Acompanhe o uso dos seus equipamentos e planeje a manutenção.',
  personal_profile: 'Perfil pessoal',
  personal_profile_desc: 'Crie seu perfil esportivo e acompanhe sua evolução.',
  contact_title: 'Fale com a gente',
  contact_description: 'Dúvidas ou sugestões sobre o Cadence180? Envie uma mensagem para nossa equipe.',
  email_us: 'Enviar um e-mail',
  footer_copyright: '© Socratop. Todos os direitos reservados.',
};

export function cadenceStoreUrl(language: string) {
  return language === 'pt-BR'
    ? 'https://apps.apple.com/br/app/cadence180-metr%C3%B4nomo/id6746228613'
    : 'https://apps.apple.com/app/cadence180/id6746228613';
}
