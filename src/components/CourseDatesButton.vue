<script setup>
import {computed} from 'vue';
const props=defineProps({course:{type:String,required:true}});
const url=computed(()=>'https://wa.me/5511971451973?text='+encodeURIComponent(`Vim do site, vi todas as informações do curso ${props.course} e gostaria de saber as datas das próximas turmas.`));
</script><template><section class="course-dates-contact"><h2>DATAS DAS AULAS</h2><p>Consulte o atendimento para conhecer as datas das próximas turmas.</p><a :href="url" class="primary enrollment-button" target="_blank" rel="noopener noreferrer">Ver datas das aulas pelo atendimento</a></section></template>